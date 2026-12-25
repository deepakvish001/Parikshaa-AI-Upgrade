In a harbour programming contest, every entry plans ferry routes. A test has `x` islands and `S − x` ferries, where `1 ≤ x ≤ S − 1`. Entry `i` is slow only when both numbers are large: it **fails a test if `x > a[i]` and `S − x > b[i]`**.

You may submit **exactly two hacking tests**, with `x1` and `x2` islands. The judges reject near copies, so `|x1 − x2| ≥ G`. An entry is broken if it fails at least one of your tests.

**Find the largest number of entries you can break.**

Write the function `mostBroken(S, G, a, b)` (in Python and C: `most_broken`).
