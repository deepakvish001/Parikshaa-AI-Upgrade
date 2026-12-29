`time_spread(times)` ko theek karo taaki wo har race ka sahi variance lautaye.

$$\text{variance} = \frac{1}{d} \sum_{j=1}^{d} (x_j - m)^2$$

Yahan $x_j$ runner $j$ ka time hai, $d$ runners ki ginti hai aur $m$ un $d$ times ka mean hai.

Editor wala function `12.5` aur `14.0` seconds jaise stopwatch times par sahi hai. Par seconds wale clock times, jaise `1700000012.50`, par, jahan runners ke beech utne hi seconds ka farak hai, ye `0`, ya `512`, ya **negative** number bhi bolta hai. Variance kabhi negative nahi ho sakta.

**Bug dhundo aur `time_spread(times)` theek karo.**

- `times` 2-D float array hai jisme `n` rows (races) aur `d` columns (runners) hain.
- **Har race ke variance wala 1-D array return karo.**
- `d` se divide karo, `d - 1` se nahi.
- Input ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
