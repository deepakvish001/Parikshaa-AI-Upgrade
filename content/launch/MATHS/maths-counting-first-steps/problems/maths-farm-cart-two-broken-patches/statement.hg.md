Plots ke grid me `h` rows aur `w` columns hain. Cart plot `(1, 1)` se plot `(h, w)` tak jaati hai, har move me ek plot **neeche** (row + 1) ya ek plot **daayein** (column + 1). **`q` dinon me se har din ke liye alag raaste gino, modulo `1000000007`** (usse divide karne par bacha remainder).

- Har din do plots `(r1, c1)` aur `(r2, c2)` keechad wale hain, cart un par nahi ja sakti.
- Dono ek hi plot bhi ho sakte hain.
- Har din alag hai, sirf us din ke do plots ke saath.
- Do raaste alag hain agar unke plots ki list alag hai.

Function `cartRoutes(h, w, days)` likho (Python aur C me: `cart_routes`) jo har din ki ek ginti lautaye.
