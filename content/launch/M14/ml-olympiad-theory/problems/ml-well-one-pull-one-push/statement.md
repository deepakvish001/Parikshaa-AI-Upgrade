A village digs a well on a straight road. House `i` stands at `a[i]` and has weight `w[i]`. A temple at `c` changes the cost by `lam` for every metre between it and the well. The well must lie from `lo` to `hi`.

$$f(x) = \sum_i w_i (x - a_i)^2 + \text{lam} \cdot |x - c|, \quad \text{lo} \le x \le \text{hi}$$

`lam` may be positive (the temple wants the well near), zero, or **negative** (the temple wants it far). The houses stay the same while `q` different offers `(c, lam, lo, hi)` are asked.

**Write `best_spots(a, w, c, lam, lo, hi)`.** `a` and `w` are 1-D arrays of length `n`; the other four are 1-D arrays of length `q`. Return two arrays of length `q`: a spot `x` in the interval where the cost is the smallest possible, and that smallest cost. If several spots are equally good, any of them is accepted. All weights of a case may be 0. Do not change the inputs.
