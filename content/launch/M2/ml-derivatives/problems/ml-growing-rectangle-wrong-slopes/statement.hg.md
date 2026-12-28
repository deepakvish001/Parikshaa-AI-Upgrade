Screen par ek rectangle hai jiska size lagaataar badalta hai. `n` pal par hume uski lambai `u`, chaudai `v`, aur dono ki slope pata hai: `du` aur `dv` batate hain ki us pal `u` aur `v` kitni tezi se badal rahe hain.

Har pal ke liye do slopes chahiye:

- area $u \cdot v$ ki slope,
- shape number $\frac{u}{v}$ ki slope. Jahan `v` 0 hai wahan shape number ki koi value nahi hoti, isliye uski slope `0.0` likho.

Starter mein pura program hai, par uske jawab galat hain. Team ne ye dekha:

- lambai ruki hui thi, chaudai badh rahi thi, aur area ki slope 0 aayi;
- usi test mein shape number gir raha tha, par uski slope positive aayi;
- whole numbers wale test mein kabhi decimals wali slope nahi aati.

**`area_and_shape_slopes(u, du, v, dv)` ko theek karo.** Chaaron 1-D arrays hain, shape `(n,)`. Array ki line mein sirf whole numbers hon to wo `int64` hai, warna `float64`. Shape `(n,)` ke do arrays return karo: $u \cdot v$ ki slopes aur $\frac{u}{v}$ ki slopes. Numbers negative bhi ho sakte hain. Inputs ko mat badalna.
