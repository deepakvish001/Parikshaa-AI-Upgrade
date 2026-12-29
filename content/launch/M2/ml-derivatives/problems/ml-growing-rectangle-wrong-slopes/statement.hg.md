`area_and_shape_slopes(u, du, v, dv)` ko theek karo taaki wo $u \cdot v$ aur $\frac{u}{v}$ ki sahi slopes lautaye.

Rectangle ki `n` moments par lambai `u` aur chaudai `v` hai, aur `du`, `dv` batate hain ki har ek kitni tezi se badal rahi hai. Har moment ke liye chahiye:

- area $u \cdot v$ ki slope;
- $\frac{u}{v}$ ki slope. `v` 0 ho to iski koi value nahi, to `0.0` likho.

Starter ke jawab galat hain:

- lambai ruki thi, chaudai badh rahi thi, aur area ki slope 0 aayi;
- usi test me ratio gir raha tha par slope positive aayi;
- poore numbers wale test me kabhi decimal wali slope nahi aati.

**`area_and_shape_slopes(u, du, v, dv)` theek karo.** Chaaron shape `(n,)` ke 1-D arrays hain. Line me sirf poore numbers hon to array `int64` hai, warna `float64`. Numbers negative ho sakte hain.

**Shape `(n,)` ke do arrays return karo: $u \cdot v$ aur $\frac{u}{v}$ ki slopes.** Inputs ko mat badalna.
