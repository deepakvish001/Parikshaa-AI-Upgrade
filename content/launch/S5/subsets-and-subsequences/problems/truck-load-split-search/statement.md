Ravi runs a small transport company in Bhiwandi. Tonight one container truck leaves for Delhi. Its insurance covers goods worth **at most** `W` paise. There are `n` consignments waiting at the godown, and consignment `i` is worth `a_i` paise. Each consignment goes on the truck **whole** or not at all.

Ravi wants to send as much value as he can, without passing the cover. **Print the largest total value of a set of consignments that is at most `W`.** If every consignment is worth more than `W`, the truck goes empty and the answer is `0`.

The numbers are big: one consignment can be worth `10^12` paise (1000 crore rupees, think of a truck full of phones), and a total can reach `3.6 · 10^13`. Use 64-bit integers.

With `n` up to 36, trying all `2^n` sets is far too slow. Write two functions:

- `listSums(w, i, end, s, out)` (in Python and C: `list_sums`): a pick / not-pick recursion over the items `w[i..end − 1]` that adds the sum of every choice to `out`. Its base case is `i = end`.
- `bestLoad(w, W)` (in Python and C: `best_load`): split the items into the first `n / 2` (rounded down) and the rest, list the sums of each half, sort the second list, and for each sum `x` of the first half that is at most `W`, find with binary search the largest sum `y` of the second half with `x + y ≤ W`. Return the best `x + y`.
