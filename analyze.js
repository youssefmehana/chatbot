module.exports = (req, res) => {
  const { message } = req.body || {};
  const reply = message ? `Echo: ${message}` : 'Hello from analyze API';
  res.status(200).json({ reply });
};
