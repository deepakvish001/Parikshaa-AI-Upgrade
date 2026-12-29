Jab society sign karti hai, hamara sales desk "Set up" dabata hai, aur ek script ek call bhejti hai. Pichle hafte message company slow thi, call fail hui, aur kisi ne phir dabaya, aur phir. Ab Lotus Park ke teen admin hain, 2,000 rupaye wale teen senders hain, aur gates dohre likhe hain.

**`setup.js` me `PUT /societies/:code` aise likho ki use kitni bhi baar bheja ja sake.** Body:

```json
{"name": "Lotus Park", "plan": "large", "gates": ["Main", "Service"], "admin": {"name": "Farida Shaikh", "phone": "9800000417"}}
```

Set-up society, uske gates aur uska admin register (`register.js`) me likhta hai, message company (`office.js`) me ek sender banata hai aur sabse aakhir me welcome bhejta hai, starter wale text ke saath. Phir state `ready` hai.

| Case | Jawab |
|---|---|
| Is call ne set-up poora kiya | `201` aur society |
| Pehle hi poora tha, details wahi hain | `200` aur society; na kuch banta hai, na bheja jaata hai |
| Yahi code doosri details ke saath aa chuka hai, poora hua ho ya nahi | `409` aur `error`; kuch nahi badalta |
| Koi kadam fail hota hai | `502` aur `error` |
| Details kam ya galat | `400` (starter me bana hai) |

Society, jaise `GET /societies/lotus` me: `{"code", "name", "plan", "state": "ready", "sender": "S-1", "gates": ["Main", "Service"], "admins": ["9800000417"]}`.

- `502` ke baad wahi call wahin se aage badhti hai jahan ruki thi, server ke restart ke baad bhi.
- `makeSender` **sender ban jaane ke baad bhi** fail ho sakta hai: sirf jawab kho gaya. Aakhir me society ka ek sender, ek admin, har gate ek baar aur ek welcome hota hai.
- Wahi call ek hi pal me kai baar aaye: ek ko `201`, baakiyon ko `200`.
- Body me fields ke kram ka koi matlab nahi.

`trouble.js` se checks failure order karte hain. Koi bhi insert bhi fail ho sakta hai.
