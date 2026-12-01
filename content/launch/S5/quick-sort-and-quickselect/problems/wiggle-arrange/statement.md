Before Diwali, Gupta Sweets puts a row of mithai boxes on the front shelf. Mohit, the owner's son, wants the row to look like a **wave**: light, heavy, light, heavy, and so on. With the weights `b[0], b[1], ..., b[n − 1]` from left to right, a wave means

`b[0] < b[1] > b[2] < b[3] > b[4] < ...`

So every box on an even place (0, 2, 4, ...) is lighter than its neighbours, and every box on an odd place is heavier than its neighbours. The signs are strict: two boxes of equal weight can never stand side by side. A shelf with one box is a wave.

Many lines can be waves, so the shop has a fixed rule. Sort the weights. The **lighter half**, the `⌈n / 2⌉` lightest boxes, goes to the even places, and the **heavier half**, the rest, goes to the odd places. Inside each half the heaviest box goes first, from the left. For the weights `3 1 4 1 5`, the lighter half is `1 1 3` and the heavier half is `4 5`, so the line is `3 5 1 4 1`.

You get `t` shelves. **For each shelf, print the shop rule's line if any wave of these boxes is possible, and `-1` if no wave is possible.** We have checked that whenever some wave exists, the shop rule's line is a wave, so the answer is well defined.

Write two functions:

- `quickSort3(a, lo, hi)` (in Python `quick_sort3(a)`, which returns a new sorted list; in C `quick_sort3`): sort with quick sort, with a **random** pivot and a three-way split into `< v`, `== v` and `> v`. Many boxes can have the same weight, and the hidden tests include weights that are already sorted, reversed, rising then falling, and all equal. A sort with a fixed pivot runs out of time on them. (Your language's library sort is also fine.)
- `waveOrder(a)` (in Python and C: `wave_order`): build the shop rule's line and return it, or return an empty result if it is not a wave.
