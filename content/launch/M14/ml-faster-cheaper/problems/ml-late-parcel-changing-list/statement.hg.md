Ridge regression model ko bilkul up to date rakho jab trips judti, hatti aur sudharti hain.

**Class `LiveModel` likho.** Trip `d` numbers ki row $x$ aur uske hours $y$ hai. Abhi list wali trips par, fixed $\lambda > 0$ ke saath:

$$A = \lambda I + \sum_i x_i x_i^\top, \quad b = \sum_i y_i x_i, \quad w = A^{-1} b$$

Koi constant term nahi. Nayi trip $x$ ke liye **guess** $w \cdot x$ aur **strangeness** $x^\top A^{-1} x$.

- `LiveModel(d, lam)`: khaali list; tab har guess 0.
- `add(x, y)`: trip judti hai. Trips judne ke order mein 1, 2, 3, … numbered; number dobara use nahi hota.
- `remove(k)`: trip `k` list se hatti hai (wo list par hai).
- `fix(k, y)`: trip `k` ke hours `y` ho jaate hain, row wahi (wo list par hai).
- `ask(x)`: (guess, strangeness) return karo; list nahi badalti.

`x` float array `(d,)` hai. Har event ke baad model **bilkul** wahi ho jo abhi ki list se seekha jaata.

2400 events `d = 150` ke saath, ya 420 events `d = 900` ke saath ho sakte hain. Har sawaal par $w$ dobara solve karna bahut slow hai.
