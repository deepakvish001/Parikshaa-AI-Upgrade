Lab ke har event ke bags uske camp ke total me jodo, aur har event ko ek hi baar gino. **`server.js` me `POST /lab/events` poora karo.**

Ek camp se 40 bags khoon mila, par board 80 dikhata hai. Hamara jawab pahunchne se pehle line toot jaaye to testing lab wahi event phir bhejta hai.

```json
{"id": "ev-7001", "try": 1, "camp": "sangli", "bags": 12}
```

`book.js` taiyaar hai: `readBook()` aur `writeBook(book)` `{"camps": {}, "seen": []}` ko file me rakhte hain. `seen` tumhare kaam ke liye hai.

1. **Naya `id`:** uske `bags` camp me jodo. Jawab `200` aur camp ka total: `{"camp": "sangli", "total": 12}`.
2. **Jo `id` pehle gina ja chuka:** kuch mat jodo. Jawab `200`, usi roop me, abhi ke total ke saath. Dohraaye event me sirf `try` alag hota hai: wo bada hota hai.
3. Ek camp ke 12 bags wale do box ki do ids hoti hain. Dono gine jaate hain.
4. `id` ya `camp` text nahi ya khaali hai, ya `bags` 1 ya usse bada poora number nahi: `400` aur `{"error": "..."}`, apne words me. Kuch mat jodo. Lab phir theek kiya event **usi `id` se** bhejta hai, aur wo gina jaana chahiye.
5. Restart ke baad bhi ye sab sach rehta hai.

`GET /camps` taiyaar hai aur totals deta hai, jaise `{"sangli": 12}`. Server `process.env.PORT` par sunta hai.
