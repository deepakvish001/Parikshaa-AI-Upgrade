Find the gap left after `M` boosting rounds with fixed leaves, and how many rounds close each leaf.

Every farm of a leaf starts wrong by the same **gap** $g$ (true minus guess; may be negative). In each round a leaf with $n$ farms adds the same value to all their guesses:

$$v = \text{rate} \cdot \frac{\text{sum of the present gaps of its farms}}{n + \lambda}$$

So every gap in the leaf shrinks by $v$. $\lambda \ge 0$ holds back leaves with few farms. There may be a million million rounds, so **work out by hand what is left**.

**Write `gap_after(gap, rows, rate, lam, M, tol)`.** `gap` and `rows` have shape `(K,)`: each leaf's starting gap and number of farms. **Return two arrays** of shape `(K,)`:

- `left`: each leaf's gap after exactly `M` rounds, with its sign;
- `need`: the smallest number of rounds (0 or more) after which the leaf is **closed**: the size of its gap, without the sign, is at most `tol · (1 + 0.000000001)`. The tiny extra makes an exact hit count as closed.

The part of a gap that goes away in one round can be as small as `0.00000000001`. Then `1 - part` loses digits. `np.log1p(z)` gives $\log(1 + z)$ without that loss. Do not change the inputs.
