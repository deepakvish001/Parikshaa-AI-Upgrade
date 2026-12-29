There are `n` planks numbered `1` to `n`, and plank `i` has a mark `marks[i]`. A set of planks is wanted whose marks XOR to exactly `target` (the empty set has XOR `0`). Write each such set as the list of its plank numbers in increasing order. **Find the list that comes first in dictionary order.** If no set works, report it.

In dictionary order, compare the first numbers, then the second, and so on; a list that is the beginning of another comes before it. For example `[1, 4, 9]` comes before `[1, 5]`, and `[1, 4]` comes before `[1, 4, 9]`.

Write the function `firstPlankList(marks, target)` (in Python and C: `first_plank_list`). It returns the plank numbers; return the single value `-1` when no set works.
