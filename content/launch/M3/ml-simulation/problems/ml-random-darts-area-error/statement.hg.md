Random points se `a` se `b` tak `f` ke neeche ka area estimate karo aur uska standard error do.

Har uniform $u_i$ (0 se 1) ek jagah banta hai, aur wahan height padhte hain:

$$x_i = a + (b - a) \cdot u_i, \qquad y_i = f(x_i)$$

$$\text{area} = (b - a) \cdot \bar{y}, \qquad \bar{y} = \frac{1}{n} \sum_{i=1}^{n} y_i$$

$$\text{error} = (b - a) \cdot \frac{s}{\sqrt{n}}, \qquad s = \sqrt{\frac{1}{n - 1} \sum_{i=1}^{n} (y_i - \bar{y})^2}$$

$n$ random numbers ki ginti hai.

**`guess_area(f, a, b, u)` likho.** `f` jagahon ka 1-D array leta hai aur heights lautata hai. `u` 1-D float array hai.

**Area aur uska standard error, isi order me return karo.** Jahan $f(x)$ negative ho wo hissa negative area gina jaata hai. `u` ko mat badalna.

Aas paas ka program cases padhta hai, `f` banata hai aur results print karta hai.
