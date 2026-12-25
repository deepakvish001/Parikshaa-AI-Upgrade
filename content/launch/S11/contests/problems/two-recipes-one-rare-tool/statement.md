`n` blacksmiths in a village each have one order to make today. The village owns `m` special tools, numbered `1` to `m`, and **only one of each**.

Every blacksmith knows exactly two recipes for his order, recipe A and recipe B. A recipe takes `h` hours and needs a list of tools. The list may be empty. He must choose **one** of his two recipes.

All blacksmiths start in the morning and work at the same time, and each keeps the tools of his recipe for the whole day. So **no tool may be needed by the chosen recipes of two different blacksmiths**. The working day ends when the slowest blacksmith finishes.

**Find the smallest possible length of the day in hours, or -1 if no choice of recipes works.**

Write the function `shortestDay(n, m, recipes)` (in Python and C: `shortest_day`). `recipes` has `2n` entries: entries `2i` and `2i+1` (counting from 0) are the recipes A and B of blacksmith `i`.
