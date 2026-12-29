Kai routes ke monthly passengers multiplicative seasons wale Holt-Winters se forecast karo, kyunki busy months anupaat mein badhte hain (festival month hamesha lagbhag "1.4 times a usual month").

Ek route ke liye $y_t$ month $t$ (0 se), $m$ season ki lambai. Level $l$, trend $b$ aur factors $S_0, \ldots, S_{m-1}$ rakho; month $t$ factor $t \bmod m$ use karta hai.

**Shuruaat.** $A$, $B$ pehle aur agle $m$ months ke means:

$$l = A, \quad b = \frac{B - A}{m}, \quad S_i = \frac{y_i}{A}$$

**Har month** $t = m, \ldots, n-1$, $i = t \bmod m$, prime wali values nayi:

$$\hat{y}_t = (l + b) \cdot S_i$$

$$l' = \alpha \cdot \frac{y_t}{S_i} + (1 - \alpha)(l + b)$$

$$b' = \beta \cdot (l' - l) + (1 - \beta) \cdot b$$

$$S_i' = \gamma \cdot \frac{y_t}{l'} + (1 - \gamma) \cdot S_i$$

**Aakhri month ke baad**, $h = 1, 2, \ldots$ aage:

$$\hat{y}_{n-1+h} = (l + h \cdot b) \cdot S_{(n-1+h) \bmod m}$$

**`season_ahead(counts, m, alpha, beta, gamma, steps)` likho.** `counts` 2-D float array hai, har route ki row, har month ka column; har route ka apna level, trend aur factors. **Do float arrays return karo:**

- `ahead`, shape `(routes, steps)`: agle `steps` guesses, bina round, 0 se neeche wala guess waisa hi;
- `miss`, shape `(routes,)`: $t = m, \ldots, n-1$ par $|y_t - \hat{y}_t|$ ka mean.

Input mat badalna.
