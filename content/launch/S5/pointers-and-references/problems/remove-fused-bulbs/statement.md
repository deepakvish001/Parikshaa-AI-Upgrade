A string of bulbs is a linked list. Bulbs are numbered `1` to `n`, each with a colour from `1` to `100`. `h` is the bulb next to the plug, and `next[i]` comes right after `i`, or `0` if `i` is last. All bulbs of colour `v` are fused. **For each string, remove them and print the numbers of the bulbs left, from the plug to the end, or `EMPTY` if none is left.**

Write a function `removeAll(col, nxt, head, v)` (in Python and C: `remove_all`) that unlinks every bulb of colour `v` and returns the first bulb left, or `0`. You may build real nodes, or work on the arrays as given; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** The first bulbs can be fused too, so the head changes. A **dummy** bulb in front of the first makes this like every other case.
