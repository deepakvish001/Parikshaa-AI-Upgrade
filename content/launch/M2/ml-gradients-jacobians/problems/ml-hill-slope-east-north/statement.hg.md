Har point par quadratic height function ke exact partial derivatives lautao.

`x` kitna east hai, `y` kitna north, dono 100 metres ki units me:

$$h(x, y) = a x^2 + b x y + c y^2 + d x + e y + g$$

**East slope** wo rate hai jisse `h` badhta hai jab sirf `x` hile; **north slope**, jab sirf `y` hile:

$$\frac{\partial h}{\partial x} \quad \text{and} \quad \frac{\partial h}{\partial y}$$

**`two_slopes(coef, points)` likho.** `coef` chhe numbers `a, b, c, d, e, g` isi order me wala 1-D float array hai. `points` shape `(n, 2)` ka float array hai, har row ek `x, y`.

**Shape `(n, 2)` ka float array return karo:** column 0 me east slope, column 1 me north slope, usi order me. Inputs ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
