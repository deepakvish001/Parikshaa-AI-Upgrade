A railway keeps thousands of announcements, most of them short and a few very long. Padding all of them to the longest one wastes work. Instead, at every step the network touches only the announcements that still have a word left.

The words come in one array `tokens` of shape `(S, D)`: all words of row 0, then all words of row 1, and so on. Row `i` has `lengths[i]` words, maybe 0. Do this:

1. **Order.** Sort the rows by length, longest first. Rows of equal length keep their original order.
2. **Sizes.** Step $s$ (from 0) has as many live rows as there are rows with length greater than $s$. Steps go on while a row is live.
3. **Pack.** List the words in the order they are used: step by step, and inside a step in the sorted order of the rows. Each entry is the word's place in `tokens`.
4. **Run.** Every row starts with a state of zeros and reads its words in order with $h = \tanh(x W + h_{prev} U + b)$.
5. **Saved.** A padded run does `N` times the longest length row-steps. Count how many of them the packed run does not do.

**Write `shrinking_run(tokens, lengths, W, U, b)`.** `W` is `(D, H)`, `U` is `(H, H)`, `b` is `(H,)`. Return `order` (`N` row numbers), `sizes`, `pack` (`S` places), `saved` (an integer) and `last` of shape `(N, H)`: the final state of each row, **in the original order of the rows**. An empty row ends with zeros. Do not change the inputs. The tests hold batches where a padded table is too big or too slow.
