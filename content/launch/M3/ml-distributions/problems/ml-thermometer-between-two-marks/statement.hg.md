`first` par normal density aur `first` se `second` ke beech ka chance lautao.

Reading $X$ `mean` aur `sd` (0 se upar) wala normal hai. **Density**:

$$f(x) = \frac{1}{\text{sd} \cdot \sqrt{2\pi}} \cdot \exp\left(-\frac{z^2}{2}\right), \quad z = \frac{x - \text{mean}}{\text{sd}}$$

Do marks ke beech chance curve ke neeche ka area hai.

**`between_marks(mean, sd, first, second)` likho.** `first`, `second` same lambai ke 1-D float arrays.

**Do arrays return karo:**

1. har `first[i]` par density;
2. reading `first[i]` aur `second[i]` ke beech hone ka chance.

Koi bhi mark bada ho sakta hai; chance negative nahi, aur barabar hon to 0. Inputs ko mat badalna.

Mean se door `1e-150` jaise chances aam hain; unke **pehle chhe digits** sahi hone chahiye (`0` accept nahi).

`math.erf` aur `math.erfc` use kar sakte ho (ek number at a time). Mean 0, sd 1 par $-a$ se $a$ ka chance $a \ge 0$ ke liye `math.erf(a / math.sqrt(2))` hai, aur `math.erfc(y)` $1 - \text{erf}(y)$ hai, 0 par round hue bina.
