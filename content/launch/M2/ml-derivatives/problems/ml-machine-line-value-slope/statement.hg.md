Kuch chhoti machines ek line mein khadi hain. Number `x` pehli machine mein jaata hai, uska result doosri mein, aur aise hi aage. Aakhri result hi jawab $y$ hai.

Agar machine mein aane wala number $z$ hai, to machine ye deti hai:

- `add c`: $z + c$
- `scale c`: $c \cdot z$
- `power c`: $z^c$, jahan `c` 0 se 4 tak ka whole number hai, aur har $z$ ke liye $z^0 = 1$, 0 ke liye bhi
- `exp`: $e^z$
- `log`: $z$ ka natural logarithm (base $e$)
- `tanh`: $\tanh(z)$, jiski $z$ par slope $1 - \tanh(z)^2$ hai

**`line_value_slope(steps, x)` likho.** `steps` line ke kram mein `(name, c)` jodon ki list hai. `exp`, `log` aur `tanh` ke liye number `c` 0 hai aur uska koi matlab nahi. `x` shape `(m,)` ka `float64` array hai; har entry line se alag alag guzarti hai.

Shape `(m,)` ke do arrays return karo: jawab $y$, aur slopes $\frac{dy}{dx}$, jo batati hain ki pehla number badalne par aakhri result kitni tezi se badalta hai. Ek bhi machine na ho to $y = x$ aur slope 1 hai. `x` ko mat badalna.
