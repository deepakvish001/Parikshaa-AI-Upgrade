The ticket counter at Itarsi Junction writes down its earnings every day. Over `n` days the earnings, in paise, are `a[1], a[2], ..., a[n]`.

The station master, Mrs. Bhatia, asks `q` questions. Each question gives a range of days `l` to `r` and a number `k`. **For each question, print the `k`-th largest earning among days `l` to `r`.** List the earnings of those days from the largest down, repeats included; the answer is the one at place `k`. So `k = 1` asks for the largest and `k = r − l + 1` for the smallest.

A range can hold `20000` days and there are up to `50` questions. Sorting each range works, but the point of this problem is a faster tool: quickselect.

Write two functions:

- `quickselect(b, idx)` (in C `quickselect(b, m, idx)`): return the item that would sit at index `idx` (0-based) if `b` were sorted in rising order. Use a **random** pivot and a three-way split into `< v`, `== v` and `> v`, and keep only the part that holds `idx`. The hidden tests include ranges that are sorted, reversed, and all equal: a fixed pivot or a two-way split runs out of time on them.
- `kthLargest(a, l, r, k)` (in Python and C: `kth_largest`): copy days `l..r` and return the `k`-th largest of them with `quickselect`.
