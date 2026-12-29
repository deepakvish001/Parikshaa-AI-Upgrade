Sadak par kuan aisi jagah lagao ki weighted quadratic kharch plus mandir ki khinch ya dhakka sabse kam ho, kai offers ke liye.

**`best_spots(a, w, c, lam, lo, hi)` likho.** `a`, `w` length `n` ke 1-D arrays: ghar `i` jagah `a[i]` par, weight `w[i]`. Baaki chaar length `q`: har ek offer `(c, lam, lo, hi)`.

$$f(x) = \sum_i w_i (x - a_i)^2 + \text{lam} \cdot |x - c|, \quad \text{lo} \le x \le \text{hi}$$

`lam` positive, zero ya **negative** (mandir kuan door chahta hai) ho sakta hai. Ghar saare offers ke liye same.

**Length `q` ke do arrays return karo:** interval mein sabse kam cost wali jagah `x`, aur wo cost. Kai jagah barabar achhi hon to koi bhi chalegi. Case ke saare weights 0 ho sakte hain. Inputs ko mat badalna.
