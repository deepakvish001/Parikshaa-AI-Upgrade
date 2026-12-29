Find the longest walk on a grid from `S` to `E` that never steps on a tile twice.

`#` tiles cannot be walked on. In one step you move down, left, right or up. The walk ends as soon as it reaches `E`. Its **length** is the number of tiles on it, counting `S` and `E`; with `E` right next to `S`, a walk can have length `2`.

**Print the length of the longest walk from `S` to `E`. If `E` cannot be reached, print `-1`.**

Write a recursive function `walk(p, length)`:

- the walk has `length` tiles, ends at tile `p`, and its tiles are marked used;
- if `p` is `E`, update the best length and return;
- otherwise flood fill to count the free tiles reachable from `p`; if `E` is not among them, or `length` plus that count is not more than the best so far, stop;
- otherwise try the four moves to free tiles: mark, call `walk`, unmark.

Store `p` as a pair `(r, c)` or one number. At most `36` tiles are open (`.` together with `S` and `E`), so recursion is at most `36` deep.
