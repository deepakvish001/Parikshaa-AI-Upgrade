For a dice board game with snakes, ladders and coins, find the expected discounted coins from every square.

**Write `square_worth(to, coins, bold, small, big, keep)`.** Squares `0` to `n - 1`; the game ends at the last. `to`, `coins` are 1-D integer arrays, `bold` a 1-D float array, all of length `n`. On square `s` she takes the big die (1 to `big`) with chance `bold[s]`, else the small die (1 to `small`); all faces equally likely.

One turn from `s` with roll `k`:

- If `s + k` is past the last square: stay on `s`, get nothing.
- Else land on `s + k` and go at once to `to[s + k]` (ladder or snake; plain squares point to themselves), only once.
- Then get `coins[q]`, `q` the final square (may be negative).

$$\text{worth}(s) = \mathbb{E}\left[ c_1 + \text{keep} \cdot c_2 + \text{keep}^2 \cdot c_3 + \dots \right]$$

$c_1, c_2, \dots$ are her turns' coins starting at `s`; $\mathbb{E}$ averages all rolls and choices. A game may go on for ever.

**Return the `n` worths.** Starting on a ladder or snake square is allowed (she is not carried before her first roll). The last square is worth 0. Do not change the inputs.
