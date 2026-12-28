Sports day par ek sensor likhta hai ki har runner line kab paar karta hai. Har race ke liye hamein **variance** chahiye: times ki apne mean se doori ke square ka average. Chhota variance matlab runners paas paas pahunche.

$$\text{variance} = \frac{1}{d} \sum_{j=1}^{d} (x_j - m)^2$$

Yahan $x_j$ runner $j$ ka time hai, $d$ runners ki ginti hai aur $m$ un $d$ times ka mean hai.

Editor mein diya function `time_spread(times)` stopwatch ke times, jaise `12.5` aur `14.0` seconds, par test hua tha aur har jawab sahi tha. Naya sensor clock time deta hai, yaani bahut purane ek din se gine hue seconds, jaise `1700000012.50`. Runners ke beech utne hi seconds hain, par ab function `0` kehta hai, ya `512`, ya **negative** number bhi. Variance kabhi negative nahi ho sakta.

**Bug dhoondho aur `time_spread(times)` ko theek karo.** `times` 2-D float array hai, `n` rows (races) aur `d` columns (runners). Har race ke variance ka 1-D array return karo. `d` se divide karo, `d - 1` se nahi. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
