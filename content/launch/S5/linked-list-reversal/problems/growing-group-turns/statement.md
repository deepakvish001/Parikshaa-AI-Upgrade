`n` cadets stand in a line, a linked list. Cut it from the front into groups of size `1`, then `2`, then `3`, and so on. **Every group turns around** (is reversed) but keeps its place. **For each line, print the cadet numbers from the front after the drill.**

The last group may have **fewer** cadets than its size. A short group turns around **only if it has an even number of cadets**; with an odd number it keeps its order.

For example, `4 7 1 3 6 2 5` has groups `[4]`, `[7 1]`, `[3 6 2]`, `[5]`, and becomes `4 1 7 2 6 3 5`. `2 5 3 1 4` has `[2]`, `[5 3]` and a short `[1 4]` of even size, and becomes `2 3 5 4 1`.

Cadets are numbered `1` to `n`; `h` is at the front, and `next[i]` is behind `i`, or `0` if `i` is last.

Write a function `turnGroups(nxt, n, head)` (in Python and C: `turn_groups`) that does this **by changing the links** and returns the new front cadet. `nxt` has one spare slot, `nxt[n + 1]`, which you may use as a **dummy** node in front of the head. You may build real nodes instead, or use `nxt` as given, where `0` plays the role of `nullptr` / `null`.
