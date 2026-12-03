const express = require('express');
const cors = require('cors');
const { RtcTokenBuilder, RtcRole } = require('agora-token');

const app = express();
app.use(cors());

const APP_ID = '76bf5a2722f44b0eb98d26c362e844c3';
const APP_CERTIFICATE = 'd7feda8271b44ffab76d1c2bc1cb80b';

app.get('/', (req, res) => res.send('setvid Agora Token Server is LIVE!'));

app.get('/api/agora-token', (req, res) => {
  const channelName = req.query.channelName;
  if (!channelName) return res.status(400).json({ error: 'channelName required' });
  const role = req.query.role === 'host' ? RtcRole.PUBLISHER : RtcRole.SUBSCRIBER;
  const expireTime = Math.floor(Date.now() / 1000) + 86400;
  const token = RtcTokenBuilder.buildTokenWithUid(APP_ID, APP_CERTIFICATE, channelName, 0, role, expireTime, expireTime);
  res.json({ token, appId: APP_ID, channelName });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Running on port', PORT));
