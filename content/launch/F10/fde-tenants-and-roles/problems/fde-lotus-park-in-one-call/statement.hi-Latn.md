**`setup.js` me `PUT /societies/:code` likho**, jo nayi housing society set up kare aur kitni bhi baar bheja ja sake.

Sales desk "Set up" dabata hai, aur ek script ye call bhejti hai. Pichle hafte wo fail hui, aur kisi ne baar-baar dabaya. Ab Lotus Park ke teen admin, 2,000 rupaye wale teen senders aur dohre gates hain. Body:

```json
{"name": "Lotus Park", "plan": "large", "gates": ["Main", "Service"], "admin": {"name": "Farida Shaikh", "phone": "9800000417"}}
```

Set-up ye karta hai:

1. society, uske gates aur admin register (`register.js`) me likhta hai;
2. message company (`office.js`) me ek sender banata hai;
3. sabse aakhir me starter wale text ka welcome bhejta hai. Phir state `ready` hai.

| Case | Jawab |
|---|---|
| Is call ne set-up poora kiya | `201` aur society |
| Pehle hi poora tha, details wahi hain | `200` aur society; na kuch banta hai, na bheja jaata hai |
| Yahi code doosri details ke saath aa chuka, poora ho ya nahi | `409` aur `error`; kuch nahi badalta |
| Koi kadam fail hota hai | `502` aur `error` |
| Details kam ya galat | `400` (starter me bana hai) |

Society, jaise `GET /societies/lotus` me: `{"code", "name", "plan", "state": "ready", "sender": "S-1", "gates": ["Main", "Service"], "admins": ["9800000417"]}`.

- `502` ke baad wahi call wahin se aage badhti hai jahan ruki thi, server restart ke baad bhi.
- Koi bhi insert fail ho sakta hai. `makeSender` **sender ban jaane ke baad bhi** fail ho sakta hai: sirf jawab kho gaya.
- Aakhir me ek sender, ek admin, har gate ek baar aur ek welcome hota hai.
- Wahi call ek hi pal me kai baar aaye: ek ko `201`, baakiyon ko `200`.
- Body ke fields ka kram matlab nahi rakhta.

`trouble.js` se checks failure order karte hain.
