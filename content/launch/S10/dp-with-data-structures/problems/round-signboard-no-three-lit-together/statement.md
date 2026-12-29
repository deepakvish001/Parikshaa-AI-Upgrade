Light panels on a round signboard for the largest total, while rates change.

- `n` panels `1, 2, ..., n` stand in a circle, so panel `n` is next to panel `1`.
- A lit panel `i` earns `a[i]` rupees.
- **Never three neighbouring panels may be lit**, also going around the circle: `n`, `1` and `2` are three neighbours.
- There are `q` changes. Change `j` sets the rate of panel `p[j]` to `w[j]`, and it stays.

**After every change, find the largest total the signboard can earn.**

Write the function `bestEarnings(n, a, p, w)` (in Python and C: `best_earnings`) that returns the `q` answers in order.
