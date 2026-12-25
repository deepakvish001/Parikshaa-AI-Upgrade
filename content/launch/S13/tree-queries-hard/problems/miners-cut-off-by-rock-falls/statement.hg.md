Ek mine me `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave kisi purani cave se khodi gayi, dono ke beech ek tunnel hai. To kisi bhi do caves ke beech theek ek raasta hai. Har cave me ek miner baitha hai.

Shuru me saari tunnels khuli hain. Phir ek ke baad ek `q` cheezein hoti hain:

- `1 u v`: patthar girte hain. Iske baad `u` se `v` ke raaste ki **har** tunnel band hai, wo bhi jo pehle khuli thi.
- `2 u v`: ek team `u` se `v` ka raasta saaf karti hai. Iske baad us raaste ki **har** tunnel khuli hai, chahe wahan kitni bhi baar patthar gire hon.
- `3 v`: jo miners ab bhi cave `v` tak chal kar aa sakte hain, wo wahan milte hain. Miner band tunnel se nahi nikal sakta.

Kind `1` aur `2` me baaki tunnels waisi hi rehti hain. Agar `u = v` hai, to raaste me koi tunnel nahi aur kuch nahi badalta.

**Kind `3` ki har line ke liye batao ki kitne miners cave `v` tak aa sakte hain**, cave `v` ke miner ko milakar. Meeting ke baad sab miners apni apni cave me laut jaate hain.

Function `minersTogether(n, p, ops)` likho (Python aur C me: `miners_together`) jo jawab kram se lautaye.
