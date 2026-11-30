Meena is making the name board for her school's annual fest in Nashik. She has wooden letter tiles, one letter on each tile. Some tiles have the **same letter**, and two tiles with the same letter look exactly alike.

She wants to see every word she can make by putting **all** her tiles in a row. Two rows are the **same word** if they show the same letters in the same order, even when the tiles were swapped. For example, with the tiles `a a b`, the rows "first a, second a, b" and "second a, first a, b" are both the word `aab`.

**Print every distinct word that uses all the tiles, in dictionary order, and then the number of distinct words.**

- Print each word on its own line.
- The words come in **dictionary order**: `aab` comes before `aba`, and `aba` comes before `baa`.
- After the words, print one line with their count.

Write a recursive function `buildArrangements(a, used, cur, out)` (in Python and C: `build_arrangements`) that works on the **sorted** tiles `a`:

- `used[i]` tells whether tile `i` is already in `cur`;
- the base case is "every tile is placed": `cur` is a word, save it;
- otherwise loop `i` from `0` to `n − 1` and try the free tile `a[i]` in the next seat. Skip tile `i` when `i > 0`, `a[i] = a[i − 1]` and tile `i − 1` is **not** used yet.

The word has at most 9 letters and at most 70000 distinct arrangements.
