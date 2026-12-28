Ek weather station ke paas kuch ghanton ki readings hain, jo alag alag quality ke thermometers se li gayi hain. Hume doosre ghanton ka temperature chahiye, aur ye bhi ki hum kitne sure hain.

Kisi bhi reading se pehle, har ghante ka asli temperature $f$ ek normal random number hai jiska mean $\mu$ hai, aur do ghanton $a$ aur $b$ ka covariance hai

$$k(a, b) = s \cdot \exp(-\frac{(a - b)^2}{2 \ell^2})$$

Yahan $s$ asli temperature ka variance hai aur $\ell$ ghanton mein length scale hai. Reading $i$ hai $y_i = f(t_i) + e_i$, jahan error $e_i$ normal hai, mean 0 aur uska **apna** variance `noise[i]`. Saare errors ek doosre se aur $f$ se independent hain, aur sab kuch jointly normal hai.

**`forecast(t, y, noise, q, mu, s, ell, extra)` likho.** `t`, `y` aur `noise` length `n` ke 1-D arrays hain; `q` mein pooche gaye `m` ghante hain. `q` ke har ghante ke liye, readings jaanne ke baad, length `m` ke teen arrays return karo:

1. asli temperature ka mean;
2. **asli temperature** ka variance;
3. us ghante par li gayi **nayi reading** ka variance, aise thermometer se jiske error ka variance `extra` hai.

Ek ghanta `t` mein do baar aa sakta hai, aur `q` ka ghanta `t` mein bhi ho sakta hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
