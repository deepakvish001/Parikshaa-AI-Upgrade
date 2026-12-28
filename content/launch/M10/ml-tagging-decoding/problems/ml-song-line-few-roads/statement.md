A small model helps a village band finish a song line, one word after another. Trying every possible line is hopeless, so the program keeps only a few **open lines** at a time.

`table` has shape `(V, V)`. `table[a, b]` is 100 times the log chance that word `b` follows word `a`, rounded to a whole number, so it is 0 or less. The **total** of a line is the sum of its steps. Every line begins at the word `start`, and the word `end` closes a line.

At first the only open line is the empty one, standing at `start` with total 0. Then rounds follow:

1. Continue every open line with each of the `V` words. The word `start` may come again like any other.
2. Of all these new lines keep the `width` ones with the largest totals (all of them if there are fewer). With equal totals, the line whose earlier part stood **earlier** in the list of open lines goes first; then the smaller word number.
3. Go through the kept lines in this order. A line that ends in `end` is put aside as **finished**; it did use up one of the `width` places of this round. The others, in this order, are the new open lines.
4. Stop if at least `width` lines are finished in all, or no line is open, or `limit` rounds are done.

A line with $n$ chosen words, `end` counted and `start` not, has the final score

$$\text{final} = \frac{\text{total}}{n^{\alpha}}$$

**Write `finish_line(table, start, end, width, limit, alpha)`.** Return the largest final score among the finished lines, and that line as a list of its chosen words (with `end`). Only when no line is finished, choose among the open lines in the same way. Two final scores closer than `1e-9` count as equal: then the line put aside earlier wins (among open lines, the one earlier in the list).

Do not change `table`. The program around your function reads the cases and prints the results.
