An office has `n` desks numbered `1` to `n`. At desk `i` the clerk either stamps your form (`next[i] = 0`) or sends you to desk `next[i]`. You start at desk `s`. Many desks can send to the same desk, and a desk can send to itself.

**For each visit, print the first desk you reach for the second time, or `-1` if a desk stamps the form before any desk repeats.**

Write a function `firstRepeat(nxt, s)` (in Python and C: `first_repeat`) that follows the links from `s` and returns that desk, or `-1`. Keep a `seen` array of size `n + 1`: mark each desk when you reach it, and stop at the first desk already marked. Use real pointers, or the array `nxt` as given, where `0` plays the role of `nullptr` / `null`.

> **Note:** The repeated desk is not always `s`. The path can walk through a few desks first and then fall into a loop. The answer is where the path first enters the loop.
