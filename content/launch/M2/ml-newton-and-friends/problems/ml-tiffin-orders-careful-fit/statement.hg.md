Damped Gauss-Newton tries se `y = c + a e^{bx}` fit karo.

Time `x` (weeks) par `y` orders the, aur curve hai

$$m(x) = c + a e^{b x}$$

Miss $C = \sum_i (m(x_i) - y_i)^2$ kam karo. $p = (a, b, c)$, $r$ $m(x_i) - y_i$ ka column, aur $J$ me har reading ki ek row jisme `a`, `b`, `c` ke liye $m(x_i)$ ki slopes. Ek **try**:

1. $(J^\top J + \text{damp} \cdot I) \, s = -J^\top r$ se jump $s$.
2. Vaada wali giraavat $q = C - \|r + J s\|^2$. $q \le 10^{-8} (1 + C)$ ho to turant ruko; ye try kuch nahi badalta.
3. Try **achhi** hai jab $p + s$ par asli miss finite ho aur asli giraavat kam se kam $0.1 q$.
4. Achhi ho: $p \leftarrow p + s$ aur `damp / 3`, par `0.0001` se kam kabhi nahi. Warna $p$ wahin aur `damp` `4 * damp`.

**`careful_fit(x, y, start, damp, tries)` likho.** `x`, `y` shape `(n,)` ke float arrays; `start` me `a, b, c`. Zyada se zyada `tries` tries.

**Teen cheezein return karo:** aakhri $p$, shape `(3,)`, uska miss $C$, aur aakhri `damp`. Inputs ko mat badalna.

Float se bada $e^{bx}$ finite nahi maana jaata. Readings unknowns se kam ho sakti hain, saare `x` barabar ho sakte hain, aur `a` 0 se shuru ho sakta hai.
