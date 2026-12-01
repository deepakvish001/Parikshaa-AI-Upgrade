Ramesh uncle needs one stamp on his form at the Rampur tehsil office. The office has `n` desks, numbered `1` to `n`. At desk `i` the clerk either stamps the form, or writes a slip that says "go to desk `next[i]`". A desk with `next[i] = 0` stamps the form.

Ramesh uncle starts at desk `s` and always goes where the slip says. Either some desk stamps his form and the visit ends, or the slips send him round and round, and at some moment he reaches a desk he has already been to.

Many desks can send you to the same desk, and a desk can even send you back to itself.

**For each visit, print the first desk that Ramesh uncle reaches for the second time. If a desk stamps his form before any desk repeats, print `-1`.**

Write a function `firstRepeat(nxt, s)` (in Python and C: `first_repeat`) that follows the links from `s` and returns that desk, or `-1`. Keep a `seen` array of size `n + 1`: mark each desk when you reach it, and stop at the first desk that is already marked. The links can be real pointers or references, or the array `nxt` as the input gives it, where `0` plays the role of `nullptr` / `null`.

> **Note:** The repeated desk is not always `s`. The path can walk through a few desks first and only then fall into a loop among other desks. The answer is the desk where the path first enters the loop.
