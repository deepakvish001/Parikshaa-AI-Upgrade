**`server.js` poora karo**: `run(job)` likho, jo job ki photos ek ke baad ek chhaapta hai, aur do routes jo uski progress aur result dikhate hain.

Ek school ne apne annual day ke prints Kiran Colour Lab ko diye, aur har ghante phone karke poochhta hai ki kitna hua. Hamara job sirf `working` aur `done` jaanta hai. School ko apni screen par ek number chahiye, aur ant me har print ki tray ki list.

`POST /jobs` `{"photos": ["IMG_1.jpg", "IMG_2.jpg", "IMG_3.jpg"]}` ke saath taiyaar hai.

**`GET /jobs/:id`**, kaam chalte waqt aur ho jaane par:

```json
{"id": 1, "state": "working", "printed": 2, "total": 3, "percent": 66}
{"id": 1, "state": "done", "printed": 3, "total": 3, "percent": 100, "result": "/jobs/1/result"}
```

- Photo tab gini jaati hai jab wo **bahar aa chuki ho**, andar jaate waqt nahi.
- `percent` neeche ki taraf round hota hai: ek bhi print baaki ho to wo kabhi 100 nahi hota.
- `result` tabhi hota hai jab job ho chuka ho.

**`GET /jobs/:id/result`**

- Ho gaya: `200` aur `{"prints": [{"photo": "IMG_1.jpg", "tray": "A1"}, …]}`, usi kram me jisme school ne bheja.
- Abhi nahi hua: `409` aur `{"error": "Not ready"}`.

Jo photo list me do baar hai wo do prints hain. Anjaan job par dono routes `404` aur `{"error": "No such job"}` dete hain.

`machine.js` ka `print(photo)` tray ka promise deta hai, jaise `"A1"`. Aazmaane ke liye `POST /machine/print` ko `{"count": 2}` do, to do prints nikalte hain. Server `process.env.PORT` par sunta hai.
