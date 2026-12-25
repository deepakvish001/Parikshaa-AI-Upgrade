Ek city bus `n` road stretches ke loop par ghoomti hai, number `0` se `n - 1`. Stretch `n - 1` ke baad phir stretch `0` aata hai. Stretch `i` par conductor ka cash box `c[i]` rupaye se badalta hai. Jab wo paise deta hai to badlav negative hota hai.

**Ride** ek shuruaati stretch aur `1` se `n` tak ki length se banti hai: wo loop par itne stretches ek ke baad ek cover karti hai. Do rides alag hain agar start ya length alag ho, to poora round har start ke liye ek baar gina jaata hai.

Number `k` se **divisible** tab hai jab wo kisi integer `t` ke liye `k · t` ho, wo integer negative ya zero bhi ho sakta hai.

**Wo rides gino jinka total badlav `k` se divisible hai.**

Function `countRides(k, c)` likho (Python aur C me: `count_rides`).
