A yield model puts farms into fixed groups, called leaves, and mends its guess in rounds. The groups never change. At the start every farm of a leaf is wrong by the same amount, the **gap** $g$ (true yield minus guess; it may be negative).

In each round, a leaf with $n$ farms adds the same value $v$ to the guess of all its farms:

$$v = \text{rate} \cdot \frac{\text{sum of the present gaps of its farms}}{n + \lambda}$$

So every gap in the leaf becomes smaller by $v$. The number $\lambda \ge 0$ holds back leaves with few farms.

There may be a million million rounds, so running them one by one is not possible. **Work out by hand what is left, then write `gap_after(gap, rows, rate, lam, M, tol)`.** `gap` and `rows` have shape `(K,)`: the gap at the start and the number of farms of each leaf. Return two arrays of shape `(K,)`:

- `left`: the gap of each leaf after exactly `M` rounds, with its sign;
- `need`: the smallest number of rounds (0 or more) after which the leaf is **closed**. A leaf is closed when the size of its gap, without the sign, is at most `tol · (1 + 0.000000001)`. The tiny extra makes an exact hit count as closed.

The part of a gap that goes away in one round can be as small as `0.00000000001`. Then `1 - part` loses digits. `np.log1p(z)` gives $\log(1 + z)$ without that loss. Do not change the inputs.

The program around your function reads the cases and prints the results.
