import http from 'http';

const port = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  if (req.url === '/httpEntry') {
    const payload = { name: 'Natenka', old: 20 };

    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8'
    });
    res.end(JSON.stringify(payload));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
});

server.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});