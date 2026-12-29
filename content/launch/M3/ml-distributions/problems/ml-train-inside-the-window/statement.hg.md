Minute `a` aur `b` ke beech uniformly aane wali train ke liye mean, variance, density aur CDF lautao.

Window $a < b$, timetable ke hisaab se minutes (negative matlab jaldi).

- **Density** window ke andar, **dono ends samet**, $\frac{1}{b - a}$, bahar 0, to poora area 1.
- $F(x)$, $x$ tak train aa jaane ka chance, $a$ tak 0 aur $b$ se aage 1.
- Mean window ka beech; variance $\frac{(b - a)^2}{12}$.

**`window_facts(a, b, x)` likho.** `a`, `b` floats; `x` 1-D float array.

**Chaar cheezein return karo: mean, variance, har `x` par density ka array, aur har `x` par $F$ ka array.** `x` ko mat badalna.
