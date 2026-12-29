`x` ko operations ki chain se guzaaro aur result aur uska derivative dono lautao.

Step me $z$ aaye to:

- `add c`: $z + c$
- `scale c`: $c \cdot z$
- `power c`: $z^c$, `c` 0 se 4 tak poora number, aur har $z$ ke liye $z^0 = 1$, 0 ke liye bhi
- `exp`: $e^z$
- `log`: $z$ ka natural log
- `tanh`: $\tanh(z)$, slope $1 - \tanh(z)^2$

**`line_value_slope(steps, x)` likho.** `steps` order me `(name, c)` pairs ki list hai. `exp`, `log`, `tanh` me `c` 0 hai aur uska koi matlab nahi. `x` shape `(m,)` ka `float64` array hai; har entry alag guzarti hai.

**Shape `(m,)` ke do arrays return karo:** results $y$ aur slopes $\frac{dy}{dx}$. Koi step na ho to $y = x$ aur slope 1. `x` ko mat badalna.
