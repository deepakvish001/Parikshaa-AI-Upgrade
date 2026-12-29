**For each question `n, a, b`, count the different bead collections of total weight `n` grams that can be bought in packs, modulo `998244353`.**

- For every positive integer `w` there are beads of weight `w` grams (1, 2, 3 grams, without end). Beads of the same weight look the same.
- A pack holds `a` beads or `b` beads, all of the same weight. You may buy any number of packs of each size and weight, and all packs are opened.

A **collection** is only how many beads of each weight you have. Which packs they came from does not matter. With `a = 2` and `b = 3`, six beads of weight 1 are one collection, whether bought as three packs of 2 or two packs of 3.

Write `countCollections(questions)` (in Python and C: `count_collections`) that returns every answer.
