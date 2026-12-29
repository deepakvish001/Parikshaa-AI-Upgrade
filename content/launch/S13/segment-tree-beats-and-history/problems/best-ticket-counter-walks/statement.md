**For a question on day `t`, find the total cost in minutes of all people from houses `l` to `r` over days `1, 2, ..., t`.** `n` houses, `1` to `n`, stand on a road; from house `i` to `p` takes `|i - p|` minutes.

One person per house buys a ticket every day. A counter at house `p` with waiting time `x` costs `|i - p| + x` from house `i`. Everybody takes the cheapest.

There are `q` days, one event each:

- `1 p x`: in the morning a counter with waiting time `x` opens at `p`, usable from this day, never closing. A house may get several.
- `2 l r`: in the evening, a question.

Day 1 is always type 1. Tickets are bought on question days too.

Write `walkingTotal(n, events)` (in Python and C: `walking_total`) that returns the answers in order.
