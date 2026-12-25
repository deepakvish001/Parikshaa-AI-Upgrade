A lab supply shop sells glass beads. For every positive integer `w` there are beads of weight `w` grams: 1 gram, 2 grams, 3 grams, and so on without end. Beads of the same weight look the same.

Beads are sold only in packs. A pack holds `a` beads or `b` beads, and all beads in one pack have the same weight. You may buy any number of packs of each size and each weight. At home all packs are opened.

A **collection** is described only by how many beads of each weight you have. It does not matter which packs they came from. For example, with `a = 2` and `b = 3`, six beads of weight 1 are one collection, bought as three packs of 2 or as two packs of 3.

**For each question `n, a, b`, count the different collections that you can buy and whose beads weigh `n` grams in total, modulo `998244353`.**

Write the function `countCollections(questions)` (in Python and C: `count_collections`) that returns the answer to every question.
