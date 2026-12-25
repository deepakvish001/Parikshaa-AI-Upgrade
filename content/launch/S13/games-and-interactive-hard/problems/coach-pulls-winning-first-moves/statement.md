Ramu kaka makes wooden toy trains. There are `k` trains on his shelf, and train `i` has `n_i` coaches joined in one line.

Two children play with them and take turns. In one turn a child picks one train and pulls out **exactly 3 or exactly 4** coaches that stand next to each other in that train. What is left on the left side and what is left on the right side become two separate trains (a side may be empty). The two parts are never joined again. A child who cannot pull anything loses.

Both children play as well as possible. **Count the first moves after which the first child wins.** Two moves are different if they pull out a different set of coaches.

Write the function `winningPulls(trains)` (in Python and C: `winning_pulls`) that returns this count.
