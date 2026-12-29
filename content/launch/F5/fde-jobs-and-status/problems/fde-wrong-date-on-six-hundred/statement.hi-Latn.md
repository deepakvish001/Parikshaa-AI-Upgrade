Raat ke nau baje ek wedding photographer Kiran Colour Lab ko phone karta hai: machine par jo 600 prints hain unpar galat tareekh hai. "Roko!" Koi rok nahi sakta. Machine subah tak chalti hai, aur jhagda hota hai ki paise kaun dega. Lab ko ek stop button chahiye, aur bill sirf un prints ka jo sach me nikle.

Queue taiyaar hai: ek machine, ek ke baad ek job, photo ke baad photo. **`server.js` poora karo**: `POST /jobs/:id/cancel` likho, aur `work()` ko aisa badlo ki wo maane.

| Job hai | Kya hota hai | Jawab |
|---|---|---|
| `waiting` | wo kabhi shuru nahi hota | `200` aur job, `cancelled` |
| `working` | machine ke andar ka print ruk nahi sakta: wo nikalta hai aur gina jaata hai. Uske baad aur koi nahi | `202` aur job, `stopping` |
| `stopping` | kuch naya nahi | `202` aur job |
| `cancelled` | kuch naya nahi | `200` aur job |
| `done` | ab der ho gayi | `409` aur `{"error": "Already printed"}` |
| anjaan | | `404` aur `{"error": "No such job"}` |

- `stopping` job ka aakhri print nikal aaye, to job `cancelled` hai.
- Agar wahi print poore order ka aakhri tha, to cancel karne ko kuch bacha nahi: job `done` hai.
- Phir machine agla waiting job leti hai.

Job hamesha waisa dikhta hai jaisa `GET /jobs/:id` dikhata hai:

```json
{"id": 1, "state": "cancelled", "printed": 214, "total": 600}
```

Aazmaane ke liye `POST /machine/print` ko `{"count": 2}` do, to do prints nikalte hain. Server `process.env.PORT` par sunta hai.
