A factory has a power contract with the electricity board. The meter keeps the **peak demand** `a[i]` of each of `n` days.

A bill check covers days `l` to `r` with a contract level `h`. The clerk reads the days in order. A day is a **penalty day** if its demand is

- **strictly greater** than `h`, and
- **strictly greater** than the demand of every earlier day of this check (days before `l` do not count).

Each penalty day is charged for its **extra** units, `a[i] - h`.

You get `q` events, in order:

- `1 i x 0`: the reading of day `i` is corrected, now `a[i] = x`.
- `2 l r h`: **print the number of penalty days and the total of their extra units.**

Write the function `recordDays(a, events)` (in Python and C: `record_days`) that returns, for each event of type 2, the count and the total.
