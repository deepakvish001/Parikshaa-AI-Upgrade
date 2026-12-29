Bus `n` stretches ke loop par ghoomti hai, number `0` se `n - 1`; stretch `n - 1` ke baad phir `0` aata hai. Stretch `i` par cash box `c[i]` rupaye se badalta hai, jo negative bhi ho sakta hai.

**Wo rides gino jinka total badlav `k` se divisible hai.**

- **Ride** ek shuruaati stretch aur `1` se `n` tak ki length hai: loop par itne stretches ek ke baad ek.
- Start ya length alag ho to rides alag hain, isliye poora round har start ke liye ek baar gino.
- Number `k` se **divisible** tab hai jab kisi integer `t` ke liye `k · t` ho; `t` negative ya zero bhi ho sakta hai.

Function `countRides(k, c)` likho (Python aur C me: `count_rides`).
