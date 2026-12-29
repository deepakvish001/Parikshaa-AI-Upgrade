You are given daily earnings `a[1], a[2], ..., a[n]` and `q` questions, each with days `l` to `r` and a number `k`. **For each question, print the `k`-th largest earning among days `l` to `r`**, repeats counted: `k = 1` is the largest and `k = r − l + 1` the smallest.

A range can hold `20000` days, with up to `50` questions. Sorting each range works, but the point is quickselect. Write:

- `quickselect(b, idx)` (in C `quickselect(b, m, idx)`): return the item that would sit at index `idx` (0-based) if `b` were sorted in rising order. Use a **random** pivot and a three-way split into `< v`, `== v`, `> v`, and keep only the part that holds `idx`. Hidden tests have sorted, reversed and all-equal ranges, where a fixed pivot or two-way split runs out of time.
- `kthLargest(a, l, r, k)` (in Python and C: `kth_largest`): copy days `l..r` and return the `k`-th largest with `quickselect`.
