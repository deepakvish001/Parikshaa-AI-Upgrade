A string of `n` bulbs is a linked list. Cut it into groups of `k` from the plug end. **Group 1 is flipped** (reversed), **group 2 is kept**, group 3 is flipped, and so on. The groups keep their places. **For each string, print the bulb numbers in the new order.**

The last group can have **fewer than `k` bulbs**. It still follows its turn: flipped if it is odd-numbered, kept if even-numbered.

For example, `6 2 8 1 4 7 3 5` with `k = 3` has groups `6 2 8`, `1 4 7`, `3 5` and becomes `8 2 6 1 4 7 5 3`.

Bulbs are numbered `1` to `n`; `h` is at the plug end, and `next[i]` is the bulb after `i`, or `0` if `i` is last.

Write a function `flipAlternate(nxt, head, k)` (in Python and C: `flip_alternate`) that changes the links into the new order and returns the new bulb at the plug end. Do not build a new list. You may build real nodes, or use `nxt` as given, where `0` plays the role of `nullptr` / `null`.

> **Note:** Strings can have `10^5` bulbs and `k` can be large. Touch each bulb only a few times.
