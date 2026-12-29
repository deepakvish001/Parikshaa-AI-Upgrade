Fill `k` places for each shopper with toys that are relevant **and** different from each other, picking one at a time.

Toy $a$ has a vector $v_a$ of whole numbers. The **likeness** of two toys is the cosine of their vectors:

$$\text{like}(a, b) = \frac{v_a \cdot v_b}{\|v_a\| \, \|v_b\|}$$

It is **0** if one of the vectors is all zeros. Each shopper has `C` candidate toys, each with a relevance $r$ from 0 to 1. At every step each candidate $a$ not yet picked gets the value

$$\lambda \cdot r_a - (1 - \lambda) \cdot \max_{b\ \text{picked}} \text{like}(a, b)$$

For the first place the value is just $\lambda \cdot r_a$. The largest likeness can be **below 0**; use it as it is. Pick the largest value. Values within $10^{-9}$ of the largest count as **equal to it**, and among these pick the **smallest toy number**.

**Write `fresh_shelves(vectors, cands, rel, lam, k)`.** `vectors` has shape `(m, d)`: row `a` is toy `a`, from 0. `cands` and `rel` have shape `(S, C)`: one row a shopper, toy numbers in **any order** and their relevance. **Return three things:**

- the pages, shape `(S, k)`: toy numbers in the order picked;
- the **coverage**: how many different toys are on at least one page, divided by `m`;
- the **variety**: for one page, the mean of $1 - \text{like}(a, b)$ over all pairs of its toys; then the mean over shoppers. With `k = 1` it is `0.0`.

A test can have up to 40,000 candidates over all shoppers and 40 places on a page, so a slow program runs out of time. Do not change the inputs.
