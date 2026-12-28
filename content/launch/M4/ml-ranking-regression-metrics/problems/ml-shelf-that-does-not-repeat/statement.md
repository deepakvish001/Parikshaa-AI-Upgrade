A toy shop in Raipur has a home page with `k` places for each shopper. The model knows which toys a shopper may like, but if it loves one red car, it fills the page with red cars. The shop wants pages that are good **and** mixed.

Toy $a$ is described by a vector $v_a$ of whole numbers. The **likeness** of two toys is the cosine of their vectors:

$$\text{like}(a, b) = \frac{v_a \cdot v_b}{\|v_a\| \, \|v_b\|}$$

It is **0** if one of the vectors is all zeros. Each shopper has `C` candidate toys, each with a relevance $r$ from 0 to 1. The page is filled one place at a time. At every step each candidate $a$ that is not picked yet gets the value

$$\lambda \cdot r_a - (1 - \lambda) \cdot \max_{b\ \text{picked}} \text{like}(a, b)$$

For the first place nothing is picked, and the value is just $\lambda \cdot r_a$. The largest likeness can be **below 0**; it is used as it is. The candidate with the largest value is picked. Values within $10^{-9}$ of the largest count as **equal to it**, and among these the **smallest toy number** is picked.

**Write `fresh_shelves(vectors, cands, rel, lam, k)`.** `vectors` has shape `(m, d)`: row `a` belongs to toy `a`, counted from 0. `cands` and `rel` have shape `(S, C)`: one row a shopper, the toy numbers in **any order** and their relevance. Return three things:

- the pages, shape `(S, k)`: toy numbers in the order they were picked;
- the **coverage**: how many different toys are on at least one page, divided by `m`;
- the **variety**: for one page, the mean of $1 - \text{like}(a, b)$ over all pairs of its toys; then the mean over the shoppers. With `k = 1` it is `0.0`.

A test can have up to 40,000 candidates over all shoppers and 40 places on a page, so a slow program runs out of time. Do not change the inputs. The program around your function reads the cases and prints the results.
