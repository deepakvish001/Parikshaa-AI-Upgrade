A weigher keeps `n` stones of `1, 2, ..., n` kilos in a row of `n` slots. Slot `i` now holds the stone of `a[i]` kilos. At night he wants stone `i` to be back in slot `i`.

He swaps two stones at a time, one in each hand. His rule: **one of the two stones must weigh an odd number of kilos and the other an even number.** The two slots may be anywhere.

**Sort the row with as few swaps as possible, and print the swaps.** It can always be done. If several shortest lists exist, any one is accepted.

Write the function `sortStones(n, a)` (in Python and C: `sort_stones`) that returns the swaps in order, each as a pair of slot numbers.
