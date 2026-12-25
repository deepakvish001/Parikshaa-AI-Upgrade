Ek farm plots ka grid hai jisme `h` rows aur `w` columns hain. Cart plot `(1, 1)` se chalti hai aur use plot `(h, w)` tak jaana hai. Ek move me wo ek plot **neeche** (row + 1) ya ek plot **daayein** (column + 1) jaati hai.

Har din do plots keechad se naram hote hain, `(r1, c1)` aur `(r2, c2)`, aur cart in dono par nahi ja sakti. Dono ek hi plot bhi ho sakte hain. `q` din hain, aur har din field naya hai, sirf us din ke do plots ke saath.

**Har din ke liye cart ke alag raaste gino, modulo `1000000007`** (usse divide karne par bacha remainder). Do raaste alag hain agar unke plots ki list alag hai.

Function `cartRoutes(h, w, days)` likho (Python aur C me: `cart_routes`) jo har din ki ek ginti lautaye.
