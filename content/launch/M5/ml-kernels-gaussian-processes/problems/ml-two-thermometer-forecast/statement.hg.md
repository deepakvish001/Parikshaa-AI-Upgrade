Alag-alag quality ke thermometers ki readings se maange gaye ghanton ka temperature aur uski uncertainty predict karo.

Kisi reading se pehle har ghante ka asli temperature $f$ normal hai, mean $\mu$, aur do ghanton $a$ aur $b$ ka covariance hai

$$k(a, b) = s \cdot \exp(-\frac{(a - b)^2}{2 \ell^2})$$

$s$ asli temperature ka variance hai aur $\ell$ ghanton mein length scale. Reading $i$ hai $y_i = f(t_i) + e_i$, jahan $e_i$ normal hai, mean 0 aur uska **apna** variance `noise[i]`. Saare errors ek doosre se aur $f$ se independent hain, aur sab jointly normal hai.

**`forecast(t, y, noise, q, mu, s, ell, extra)` likho.** `t`, `y` aur `noise` `n` lambai ke 1-D arrays hain; `q` mein `m` maange gaye ghante hain. `q` ke har ghante ke liye, readings diye hon, `m` lambai ke **teen arrays return karo**:

1. asli temperature ka mean;
2. **asli temperature** ka variance;
3. us ghante ki **nayi reading** ka variance, aise thermometer se jiske error ka variance `extra` hai.

`t` mein ek ghanta do baar ho sakta hai, aur `q` ka ghanta `t` mein bhi ho sakta hai. Inputs mat badalna.
