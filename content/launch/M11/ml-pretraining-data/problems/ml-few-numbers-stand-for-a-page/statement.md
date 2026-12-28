The same news was printed in many papers with small changes. Comparing every page with every other word by word is too slow, so each page first gets a short **signature**.

A page is a **set** of piece numbers $x$ (a number that comes twice counts once). With $P = 2147483647$, hash function $h$ has two given numbers $a_h$ and $b_h$:

$$g_h(x) = (a_h \cdot x + b_h) \bmod P$$

The signature of page $S$ has $H = \text{bands} \cdot \text{rows}$ numbers, one for each function:

$$\text{sig}_h(S) = \min_{x \in S} g_h(x)$$

Cut the signature into `bands` bands of `rows` neighbouring numbers: the functions `0 .. rows-1` are band 0, the next `rows` are band 1, and so on. Two pages are **candidates** when in at least one band **all** their numbers are equal, each at its own place.

For each pair of candidates give two shares:

- the **estimate**: at how many of the `H` places the two signatures are equal, divided by `H`;
- the **true** likeness of the two sets, $J(S, T) = \frac{|S \cap T|}{|S \cup T|}$.

**Write `find_twins(pages, a, b, bands, rows)`.** `pages` is a list of 1-D `int64` arrays; `a` and `b` are `int64` arrays of length `H`. Return three things: an integer array of shape `(K, 2)` with the candidate pairs `i < j`, pages counted from 0, sorted by `i` and then `j`; the `K` estimates; the `K` true values. `K` may be 0. Do not change the inputs.
