At the school Diwali mela, the ground is marked as a grid of square tiles. Some tiles have a stall on them (`#`), and you cannot walk there. Kabir enters at the tile `S` and must leave by the gate tile `E`. He loves the mela, so he wants his walk to be as long as possible.

In one step Kabir moves to a neighbouring tile: down, left, right or up. He never steps on the same tile twice. His walk ends as soon as he reaches `E`. The **length** of a walk is the number of tiles on it, counting `S` and `E`. A walk where `E` is the tile right next to `S` has length `2`.

**Print the length of the longest walk from `S` to `E`. If `E` cannot be reached at all, print `-1`.**

Write a recursive function `walk(p, length)`:

- the walk so far has `length` tiles, ends at the tile `p`, and every tile on it is marked used;
- if `p` is `E`, it updates the best length and returns;
- otherwise it counts, with a flood fill, the free tiles still reachable from `p`; if `E` is not among them, or if `length` plus that count is not more than the best length found so far, it stops at once;
- otherwise it tries the four moves to free tiles: mark, call `walk`, unmark.

Store the tile `p` any way you like: as a pair `(r, c)` or as one number. At most `36` tiles are open (the `.` tiles together with `S` and `E`), so the recursion is at most `36` calls deep.
