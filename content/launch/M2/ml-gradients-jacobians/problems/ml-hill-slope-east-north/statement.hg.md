Ek pahaadi gaon ke paas zameen ki height ek formula se milti hai. `x` batata hai ki tum kitna east mein ho, `y` batata hai kitna north mein, dono 100 metre ki unit mein:

$$h(x, y) = a x^2 + b x y + c y^2 + d x + e y + g$$

Ek point par do slopes pooche ja sakte hain. **East slope** batata hai ki sirf `x` chale aur `y` ruka rahe to `h` kitni tezi se badhta hai. **North slope** batata hai ki sirf `y` chale aur `x` ruka rahe to `h` kitni tezi se badhta hai. Inhe aise likhte hain

$$\frac{\partial h}{\partial x} \quad \text{and} \quad \frac{\partial h}{\partial y}$$

**`two_slopes(coef, points)` likho.** `coef` 1-D float array hai jisme chhe numbers `a, b, c, d, e, g` isi kram mein hain. `points` shape `(n, 2)` ka float array hai; har row ek `x, y` hai. Shape `(n, 2)` ka float array return karo: column 0 mein exact east slope aur column 1 mein exact north slope, har point ki ek row, usi kram mein. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
