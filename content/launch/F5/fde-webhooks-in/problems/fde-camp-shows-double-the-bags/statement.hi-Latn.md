Ravivaar ko Sangli ke donor camp se 40 bags khoon mila; hamara board 80 dikhata hai. Testing lab har aaye hue box ko ginta hai aur humein ek event bhejta hai. Hamara jawab lab tak pahunchne se pehle line toot jaaye to uska system wahi event ek baar aur bhejta hai.

```json
{"id": "ev-7001", "try": 1, "camp": "sangli", "bags": 12}
```

**`server.js` me `POST /lab/events` poora karo** taaki har event ek hi baar gina jaaye. `book.js` taiyaar hai aur `{"camps": {}, "seen": []}` ko ek file me rakhta hai: `readBook()` aur `writeBook(book)`. `seen` khaali hai, use aap kaam me lo.

- **Naya `id`:** uske `bags` camp me jodo. Jawab `200` aur camp ka total: `{"camp": "sangli", "total": 12}`.
- **Jo `id` pehle gina ja chuka:** kuch mat jodo. Jawab usi roop me, `200` aur total jo abhi hai. Lab ke liye koi aur status failure hai.
- Dohraaye gaye event me `id`, `camp` aur `bags` wahi hote hain; `try` bada hota hai.
- Ek hi camp se 12 bags wale do box aayein to wo alag ids wale do events hain. Dono gine jaate hain.
- `id` ya `camp` text nahi hai ya khaali hai, ya `bags` 1 ya usse bada poora number nahi hai: `400` aur `{"error": "..."}`, words aapke apne. Kuch nahi judta. Lab phir event theek karke **usi `id` se** bhejta hai, aur wo gina jaana chahiye.
- Hamara server restart ho jaaye to bhi ye sab sach rehta hai.

`GET /camps` totals deta hai, jaise `{"sangli": 12}`, aur taiyaar hai. Server `process.env.PORT` par sunta hai.
