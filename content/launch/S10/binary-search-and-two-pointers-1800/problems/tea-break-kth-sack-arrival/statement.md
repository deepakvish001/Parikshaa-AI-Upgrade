`n` porters carry sacks from the trucks to one shop. All start at minute `0` and keep working. Porter `i` needs `a` minutes to bring one sack. After every `s` sacks he drinks tea for `r` minutes, and then goes on. Each porter has his own `a`, `s` and `r`.

A sack **arrives** at the minute the porter reaches the shop with it. The shop counts sacks in the order they arrive. Sacks that arrive in the same minute are counted by porter number, smaller first.

**Find the minute at which the `k`-th sack arrives, and the number of the porter who brings it.**

Write the function `kthSack(n, k, a, s, r)` (in Python and C: `kth_sack`) that returns the minute and the porter.
