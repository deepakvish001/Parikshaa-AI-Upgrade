## Idea

Log ghar se bahar jaata hai: support ke paas, ticket me, chat me. Isliye sawaal ye nahi ki "kya chhupaun?", sawaal hai **"padhne wale ko kya chahiye?"** Collector ke support ko event ki id, type, flat, hamara status, aur phone ka itna hissa chahiye ki aadmi pakka ho jaaye. Ye fields ek-ek karke naam se likho. Agle mahine collector `payer.email` jodega, to wo apne aap bahar rahega. Chhupane wali list use chhod deti.

## Ek-ek kadam

**1. Ek line, aakhir me.** `res.on("finish", …)` jawab nikal jaane par chalta hai, isliye status pata hota hai. Middleware key ki jaanch aur body ke reader se pehle khada hai; tab `401` aur `400` ki bhi line banti hai. Wahan `req.body` `undefined` hai, aur `event?.id` `-` ban jaata hai.

**2. Pehle digits, phir unme se chaar.**

```js
const digits = (event?.payer?.phone ?? "").replace(/\D/g, "");
```

Seedhe text par `slice(-4)` `98220-144 17` ke liye `4 17` deta.

**3. Errors.** Zyadatar log yahin se leak hote hain. Ledger ka message poora payment quote karta hai. Tooti body ka error uske shuru ke akshar quote karta hai, aur baaki `err.body` me rakhta hai. Error ka function na ho to Express unhe khud print karta hai. Isliye hum unhe pakadte hain aur kuch print nahi karte.

**4. Address.** Key usi me hai. `req.originalUrl` is log me nahi aana chahiye.

## Aam galtiyan

- Line shuru me hi print karna: har status andaaza hoga.
- Message ki copy se `phone` hatakar baaki print karna: naam aur handle ab bhi wahin hain.

## Customer se kya kahein

"Aaj se log jaisa hai waisa unhe bheja ja sakta hai. Kal ki file me phone number aur key hain, isliye uski sirf saaf ki hui lines bhejte hain."

## Poora solution

[[code-tabs]]
