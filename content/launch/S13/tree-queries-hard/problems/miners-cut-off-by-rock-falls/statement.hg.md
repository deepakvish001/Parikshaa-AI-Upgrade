Tree paths band aur saaf hote hain; gino kitne miners cave `v` tak aa sakte hain.

- `n` caves hain. Cave `1` mine ke muh par hai, baaki har cave ki tunnel us purani cave tak hai jisse wo khodi gayi. Do caves ke beech ek hi raasta hai.
- Har cave me ek miner baitha hai. Shuru me saari tunnels khuli hain.

Phir `q` cheezein hoti hain:

- `1 u v`: patthar girte hain. `u` se `v` ke raaste ki **har** tunnel ab band hai.
- `2 u v`: team `u` se `v` ka raasta saaf karti hai. Uski **har** tunnel khuli hai, patthar kitni bhi baar gire hon.
- `3 v`: jo miners cave `v` tak chal sakte hain, wahan milte hain. Band tunnel paar nahi hoti.

Kind `1` aur `2` baaki tunnels nahi badalte. `u = v` ho to raaste me tunnel nahi, kuch nahi badalta.

**Kind `3` ki har line ke liye lautao ki kitne miners cave `v` tak aa sakte hain**, `v` ke miner ko milakar. Baad me sab apni cave laut jaate hain.

`minersTogether(n, p, ops)` likho (Python aur C me: `miners_together`) jo jawab kram se lautaye.
