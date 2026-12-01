The NCC cadets of Sardar Patel College practise a drill called "growing about-turn". The cadets stand in one line. There are `n` cadets, numbered `1` to `n`. Cadet `h` stands at the front, and for every cadet `i`, `next[i]` is the cadet standing right behind cadet `i`, or `0` if cadet `i` is last.

Havildar Gill cuts the line into groups from the front. The first group has `1` cadet, the next group has `2` cadets, the next has `3`, then `4`, and so on: each group is one bigger than the group before it. On the whistle, **every group turns around**, so the cadets inside a group stand in the opposite order. The groups themselves keep their places.

The last group may have **fewer** cadets than its number, because the line runs out. Such a short group turns around **only if it has an even number of cadets**, because the cadets turn in pairs. A short group with an odd number of cadets keeps its order.

For example, the line `4 7 1 3 6 2 5` has the groups `[4]`, `[7 1]`, `[3 6 2]` and a short last group `[5]`, so after the drill it is `4 1 7 2 6 3 5`. The line `2 5 3 1 4` has the groups `[2]`, `[5 3]` and a short last group `[1 4]` with an even count, so it becomes `2 3 5 4 1`.

You get several lines. **For each one, print the cadet numbers from the front after the drill.**

Write a function `turnGroups(nxt, n, head)` (in Python and C: `turn_groups`) that does the drill **by changing the links** and returns the cadet who now stands at the front. The array `nxt` has one spare slot, `nxt[n + 1]`, which you may use as a **dummy** node in front of the head. You may build real nodes with pointers or references instead, or use the array `nxt` as the input gives it, where `0` plays the role of `nullptr` / `null`.

> **Note:** You only know whether a group is short after you count it. Count first, then decide, then turn.
