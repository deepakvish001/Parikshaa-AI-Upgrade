A long road in Nagpur has `n` signals in a row. Each one shows red (`R`), green (`G`) or yellow (`Y`). At minute `0` their lights are given.

A signal does not change by itself. Only the control room can turn it. One **step** changes a light in this order: red becomes green, green becomes yellow, yellow becomes red.

There are `q` events, in the order of time:

- `1 t l r k`: at minute `t`, every signal from `l` to `r` makes `k` steps at once.
- `2 t l r`: a question about the signals `l` to `r`.

Look only at the signals `l` to `r` of a question. A **green wave** is a group of green signals next to each other that cannot be made longer inside `l..r`. Signals outside `l..r` play no part, even if they are green too.

**For each question, add up the number of green waves in `l..r` over the time from minute `0` to minute `t`.** If there are 3 waves for 5 minutes, this gives 15. The turn at minute `t` changes the lights from minute `t` on, so events of the same minute have no time between them.

Write the function `greenWaves(lights, events)` (in Python and C: `green_waves`) that returns the answers in the order of the questions.
