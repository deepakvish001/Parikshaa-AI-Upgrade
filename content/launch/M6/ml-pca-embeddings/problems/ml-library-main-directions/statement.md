Find the `k` directions along which library readers differ most.

`loans` has a row per reader ($n$) and a column per shelf ($d$). A direction is a list $w$ of length 1. With $c_i$ row $i$ minus the average row:

$$\text{var}(w) = \frac{1}{n - 1} \sum_{i=1}^{n} (c_i \cdot w)^2$$

The first direction has the largest variance; the second the largest among directions at right angles to the first, and so on.

**Sign rule:** in each direction the entry with the largest absolute value is positive. Absolute values less than `1e-9` apart are equal, and then the **first** entry decides.

**Write `main_directions(loans, k)`.** `loans` is a 2-D `int64` array. **Return two arrays:** the variances along the first `k` directions, largest first, shape $(k,)$, and the directions as **rows**, shape $(k, d)$.

In every test the first `k` variances are apart from each other and from the next by at least 1 percent of the largest.
