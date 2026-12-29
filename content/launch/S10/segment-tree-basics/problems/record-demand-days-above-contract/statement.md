Under updates, count the days from `l` to `r` that set a new record above `h`, and total their extra units.

`a[i]` is the peak demand on day `i` of `n`. A check covers days `l` to `r` with a level `h`, read in order. A day is a **penalty day** if its demand is

- **strictly greater** than `h`, and
- **strictly greater** than the demand of every earlier day of this check (days before `l` do not count).

Its **extra** units are `a[i] - h`.

There are `q` events, in order:

- `1 i x 0`: now `a[i] = x`.
- `2 l r h`: **print the number of penalty days and the total of their extra units.**

Write the function `recordDays(a, events)` (in Python and C: `record_days`) that returns, for each event of type 2, the count and the total.
