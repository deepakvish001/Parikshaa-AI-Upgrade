`n` blacksmiths each have one order today. There are `m` special tools, numbered `1` to `m`, and **only one of each**.

Each blacksmith has exactly two recipes, A and B, and must choose **one**. A recipe takes `h` hours and needs a list of tools, which may be empty.

All start in the morning, work at the same time, and keep the tools of their recipe all day. So **no tool may be needed by the chosen recipes of two different blacksmiths**. The day ends when the slowest one finishes.

**Find the smallest possible length of the day in hours, or -1 if no choice of recipes works.**

Write the function `shortestDay(n, m, recipes)` (in Python and C: `shortest_day`). `recipes` has `2n` entries: entries `2i` and `2i+1` (counting from 0) are the recipes A and B of blacksmith `i`.
