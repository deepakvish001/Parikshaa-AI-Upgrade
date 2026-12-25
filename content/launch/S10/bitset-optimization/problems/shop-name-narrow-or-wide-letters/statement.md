Irfan paints shop signboards. A new shop name has `n` letters, and Irfan paints **every** letter once, in one row with no gaps. Each letter has two styles with their own widths: letter `i` takes `a[i]` units in the first style and `b[i]` units in the second.

The wall has space for a board of width `g`. The painted name may be shorter or longer than `g`.

**Choose a style for every letter so that the total width is as close to `g` as possible, and find that total width.** If a shorter total and a longer total are equally close, take the shorter one.

Write the function `bestWidth(g, a, b)` (in Python and C: `best_width`) that returns the total.
