You are given letter tiles as a word `s`; some letters repeat. **Print every distinct word that uses all the tiles, one per line, in dictionary order, then the number of distinct words.** Swapping two tiles with the same letter does not make a new word: with tiles `a a b` the words are `aab`, `aba`, `baa`.

Write a recursive function `buildArrangements(a, used, cur, out)` (in Python and C: `build_arrangements`) on the **sorted** tiles `a`:

- `used[i]` tells whether tile `i` is already in `cur`;
- when every tile is placed, `cur` is a word: save it;
- otherwise loop `i` from `0` to `n − 1` and try the free tile `a[i]` next. Skip tile `i` when `i > 0`, `a[i] = a[i − 1]` and tile `i − 1` is **not** used yet.

The word has at most 9 letters and at most 70000 distinct arrangements.
