Seats 12 to 20 in a row, both included: how many? Not 20 − 12 = 8, but **9**: 12, 13, …, 20. This "fence-post" idea is behind most off-by-one bugs: a fence 8 metres long with a post every metre has 9 posts.

| Loop | Values of i | Rounds |
|---|---|---|
| `i = 1; i <= n` | 1 … n | n |
| `i = 1; i < n` | 1 … n − 1 | n − 1 |
| `i = 0; i < n` | 0 … n − 1 | n |
| `i = 0; i <= n` | 0 … n | n + 1 |
| `i = a; i <= b` | a … b | b − a + 1 |

Example 2 counts seats 12 to 20 with a loop and with the formula `last − first + 1`; both give 9.

**How to check:** for any loop, ask two questions. *What is the first value?* *What is the last value?* Then test the smallest input (n = 1, or first = last) by hand. Off-by-one bugs nearly always show up there.
