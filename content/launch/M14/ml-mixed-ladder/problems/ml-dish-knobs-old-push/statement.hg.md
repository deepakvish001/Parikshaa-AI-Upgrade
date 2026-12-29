Step size aur momentum (heavy ball) chuno jo sabse tez converge karein, jab stiffness `flat` se `steep` ke beech ho.

**`set_knobs(flat, steep, shrink, stiff, start)` likho.** Disha $i$ ki stiffness $h_i$ hai, aur uska miss aise badalta hai:

$$e_i^{(k+1)} = e_i^{(k)} - a\, h_i\, e_i^{(k)} + b\,(e_i^{(k)} - e_i^{(k-1)})$$

$a > 0$, $0 \le b < 1$; pehle step mein $b$ wala hissa 0. Fixed knobs aur ek $h$ ke liye miss har step lagbhag $g(a, b, h)$ guna sikudta hai: sabse bure start ke liye $|e^{(k)}|^{1/k}$ ki limit. **Best knobs `flat` se `steep` tak ke $h$ par sabse bade $g$ ko sabse chhota karte hain**; us value ko $r$ kaho.

**Chaar values return karo:**

1. best $a$ aur best $b$;
2. **promise**: sabse chhota whole $k \ge 1$ jahan $r^k \cdot \text{shrink} \le 1.000001$;
3. **asli ginti**: in knobs se `start` misses aur `stiff` stiffnesses par steps chalao; pehla $k \ge 1$ jahan $\|e^{(k)}\| \cdot \text{shrink} \le 1.000001 \cdot \|e^{(0)}\|$ ($\|e\|$ squares ke jod ka root hai).

Best pair theek ek hai. Exact nikaalo, round mat karo: 0.0000001 se off knobs ginti badal sakte hain. Inputs ko mat badalna.
