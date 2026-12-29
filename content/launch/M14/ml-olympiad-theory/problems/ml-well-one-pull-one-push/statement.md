Place a well on a road to minimise a weighted quadratic cost plus a pull or push from a temple, for many offers.

**Write `best_spots(a, w, c, lam, lo, hi)`.** `a`, `w` 1-D arrays of length `n`: house `i` stands at `a[i]` with weight `w[i]`. The other four have length `q`: one offer `(c, lam, lo, hi)` each.

$$f(x) = \sum_i w_i (x - a_i)^2 + \text{lam} \cdot |x - c|, \quad \text{lo} \le x \le \text{hi}$$

`lam` may be positive, zero or **negative** (the temple wants the well far). Houses are the same for all offers.

**Return two arrays of length `q`:** a spot `x` in the interval with the smallest possible cost, and that cost. If several spots are equally good, any is accepted. All weights of a case may be 0. Do not change the inputs.
