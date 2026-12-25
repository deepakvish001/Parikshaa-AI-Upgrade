A straight road beside a new metro line in Lucknow has `n` houses, numbered `1` to `n`. Neighbours live 1 minute of walking apart, so from house `i` to house `p` it takes `|i - p|` minutes.

One person from each house buys a metro ticket every day. A ticket counter at house `p` has a waiting time of `x` minutes. Using it from house `i` costs `|i - p| + x` minutes. Everybody always takes the counter with the smallest cost.

There are `q` days, and each day has exactly one event:

- `1 p x`: early in the morning a new counter with waiting time `x` opens at house `p`. People can use it from this day on, and it never closes. A house may get several counters.
- `2 l r`: in the evening the city asks a question about the houses `l` to `r`.

Day 1 always has an event of type 1. People buy their ticket on every day, also on the days with a question.

**For a question on day `t`, find the total cost in minutes of all people from the houses `l` to `r` over all the days `1, 2, ..., t` together.**

Write the function `walkingTotal(n, events)` (in Python and C: `walking_total`) that returns the answers in the order of the questions.
