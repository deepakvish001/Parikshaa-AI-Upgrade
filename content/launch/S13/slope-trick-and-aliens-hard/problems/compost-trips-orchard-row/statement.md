`n` mango trees stand in one row. Tree `i` needs exactly `a[i]` baskets of compost.

Budhram brings compost with a cart. On one trip he picks a first tree and a last tree (they may be the same tree), and leaves **exactly one basket at every tree from the first to the last**. He cannot skip a tree in between. Different trips may cover the same trees.

A tree that gets too little or too much is harmed: every missing basket and every extra basket at tree `i` costs the orchard `w[i]` rupees.

The owner has `q` questions. In question `j` Budhram may make **at most** `k[j]` trips. **For every question find the least total loss in rupees.** The questions are independent: each one starts with no compost at any tree.

Write the function `leastLosses(n, a, w, k)` (in Python and C: `least_losses`) that gives the answers in the order of the questions.
