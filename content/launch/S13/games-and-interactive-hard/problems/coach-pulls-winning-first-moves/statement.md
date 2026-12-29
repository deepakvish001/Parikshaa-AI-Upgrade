**Count the winning first moves in a game of pulling coaches out of toy trains.**

There are `k` trains, and train `i` has `n_i` coaches in one line. Two children take turns. In a turn a child picks one train and pulls out **exactly 3 or exactly 4** neighbouring coaches. The left part and the right part become two separate trains (a side may be empty) and are never joined again. A child who cannot pull anything loses.

Both play as well as possible. **Count the first moves after which the first child wins.** Two moves are different if they pull out a different set of coaches.

Write `winningPulls(trains)` (in Python and C: `winning_pulls`) that returns this count.
