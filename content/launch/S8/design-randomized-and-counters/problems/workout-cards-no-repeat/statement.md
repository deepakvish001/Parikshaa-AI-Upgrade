Deal the numbers `1` to `n` in random order without repeating any until all are dealt, using the given random formula.

The cards not yet dealt sit in places `0, 1, ..., left - 1`. A fresh deck has `left = n` and place `p` holds exercise `p + 1`.

The app keeps a number `state`, which starts at `seed`.

- `draw()`: first set `state = (state × 48271) % 2147483647`. Take place `p = state % left`. The card at `p` is the answer. The card at place `left - 1` moves to place `p`, and `left` goes down by 1. If `left` is now `0`, the deck becomes fresh again. Return the answer.
- `restart()`: the deck becomes fresh. `state` is **not** changed. It returns nothing.

**Write the class `WorkoutCards`** with the constructor `WorkoutCards(n, seed)` and these two methods. `n` can be very large. In C the names are `cards_new`, `cards_draw` and `cards_restart`.
