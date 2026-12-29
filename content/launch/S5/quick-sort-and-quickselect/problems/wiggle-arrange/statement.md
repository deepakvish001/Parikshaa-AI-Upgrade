Weights `b[0], b[1], ..., b[n − 1]` form a **wave** when

`b[0] < b[1] > b[2] < b[3] > b[4] < ...`

So even places (0, 2, 4, ...) are lighter than their neighbours and odd places heavier. The signs are strict. One box is a wave. The rule: sort the weights; the **lighter half** (the `⌈n / 2⌉` lightest) goes to the even places, the **heavier half** to the odd places; inside each half the heaviest goes first, from the left. For `3 1 4 1 5`: halves `1 1 3` and `4 5`, line `3 5 1 4 1`.

You get `t` shelves. **For each, print this rule's line if any wave of these boxes is possible, and `-1` if not.** Whenever some wave exists, the rule's line is a wave.

Write two functions:

- `quickSort3(a, lo, hi)` (in Python `quick_sort3(a)`, which returns a new sorted list; in C `quick_sort3`): quick sort with a **random** pivot and a three-way split into `< v`, `== v`, `> v`. Weights repeat, and hidden tests are sorted, reversed, rising then falling, or all equal: a fixed pivot runs out of time. (Your library sort is also fine.)
- `waveOrder(a)` (in Python and C: `wave_order`): build the rule's line and return it, or an empty result if it is not a wave.
