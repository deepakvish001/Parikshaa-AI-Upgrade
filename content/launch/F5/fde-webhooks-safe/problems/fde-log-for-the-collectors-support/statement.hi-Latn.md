Webhook ki har request ke liye ek surakshit log line likho, private data ke bina. **`server.js` me log badlo.**

Ek payment nahi mil raha, aur payments collector ka support hamare webhook ka log maangta hai. Usme residents ke poore phone number aur UPI handle hain, aur wo key bhi jisse koi bhi hume payment bhej sakta hai.

`/collector/events` ki har request ka jawab ho jaane par `console.log` ye likhta hai:

```
webhook 200 event=pay-81 type=payment.paid flat=B-204 phone=4417
```

Yahan ye message `/collector/events?key=kept-in-the-drawer` par aaya:

```json
{"id": "pay-81", "type": "payment.paid", "flat": "B-204", "amount": 1800,
 "payer": {"name": "Asha Rane", "phone": "+91 98220 14417", "upi": "asha.rane@upi"}}
```

- `webhook` ke baad wo status hai jo collector ko mila.
- `phone` aakhri chaar **digits** dikhata hai. Space aur dash kahin bhi ho sakte hain, jaise `98220-144 17`.
- Jo field nahi hai uske liye `-` likho, `payer` na ho tab bhi.
- **In lines aur shuru ki line ke alawa log me kuch nahi jaata**: na naam, na handle, na key, na error ka text.

Jawab waise hi rehte hain:

| | Status | Jawab |
|---|---|---|
| rakh liya | `200` | `{"received": true}` |
| galat key; body padhi nahi jaati | `401` | `{"error": "Wrong key"}` |
| JSON nahi hai | `400` | `{"error": "Not JSON"}` |
| `keep` throw karta hai, jaise anjaan flat par | `500` | `{"error": "Try again later"}` |

`401` aur `400` me chaaron field `-` hain; `500` me wo pata hote hain. `ledger.js` mat badlo. Server `process.env.PORT` par sunta hai.
