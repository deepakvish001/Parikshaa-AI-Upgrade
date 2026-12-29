Lake View society ka ek payment nahi dikh raha. Collector ka support likhta hai: "Apne webhook ka kal ka log bhej dijiye." Log taiyaar hai, par usme residents ke poore phone number aur UPI handle hain, aur wo key bhi jisse koi bhi hume payment bhej sakta hai. Ise mail par koi nahi bhej sakta.

**`server.js` me log badlo** taaki use jaisa hai waisa bheja ja sake. `/collector/events` ki har request ka jawab ho jaane par `console.log` ek line likhe:

```
webhook 200 event=pay-81 type=payment.paid flat=B-204 phone=4417
```

jab ye message `/collector/events?key=kept-in-the-drawer` par aaye:

```json
{"id": "pay-81", "type": "payment.paid", "flat": "B-204", "amount": 1800,
 "payer": {"name": "Asha Rane", "phone": "+91 98220 14417", "upi": "asha.rane@upi"}}
```

- `webhook` ke baad wo status hai jo collector ko mila.
- `phone` aakhri chaar **digits** dikhata hai. Log space aur dash kahin bhi laga dete hain, jaise `98220-144 17`.
- Jo field message me nahi hai wo `-` likha jaata hai, `payer` hi na ho tab bhi.
- **In lines aur shuru ki line ke alawa log me kuch nahi jaata**: na naam, na handle, na key, na error ka text.

Jawab waise hi rehte hain:

| | Status | Jawab |
|---|---|---|
| rakh liya | `200` | `{"received": true}` |
| galat key; body padhi nahi jaati | `401` | `{"error": "Wrong key"}` |
| JSON nahi hai | `400` | `{"error": "Not JSON"}` |
| `keep` throw karta hai, jaise anjaan flat par | `500` | `{"error": "Try again later"}` |

`401` aur `400` me chaaron field `-` hain; `500` me wo pata hote hain. `ledger.js` badal nahi sakte. Server `process.env.PORT` par sunta hai.
