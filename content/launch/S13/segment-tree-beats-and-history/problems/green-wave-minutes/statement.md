**For each question, add up the number of green waves in `l..r` over the time from minute `0` to minute `t`.** `n` signals show red (`R`), green (`G`) or yellow (`Y`), given at minute `0`.

One **step** turns red to green, green to yellow, yellow to red. There are `q` events in time order:

- `1 t l r k`: at minute `t`, signals `l` to `r` make `k` steps at once.
- `2 t l r`: a question.

A **green wave** is a group of neighbouring green signals that cannot be made longer inside `l..r`; signals outside play no part.

3 waves for 5 minutes give 15. A turn at minute `t` acts from `t` on, so events of the same minute have no time between them.

Write `greenWaves(lights, events)` (in Python and C: `green_waves`) that returns the answers in order.
