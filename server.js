const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from my first Node.js server');
});
server.listen(process.env.PORT || 3001, () => {
  console.log(`Server running on http://localhost:${server.address().port}`);
});
module.exports = server;