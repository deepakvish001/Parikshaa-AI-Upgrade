A joinery keeps `n` planks in a rack, numbered `1` to `n`. Plank `i` carries a mark `marks[i]`. A customer wants a set of planks whose marks XOR to exactly `target`. The empty set has XOR `0`.

Many sets may work, so the joiner writes each one as the list of its plank numbers in increasing order, and picks the list that comes **first in dictionary order**: compare the first numbers, then the second, and so on; a list that is the beginning of another comes before it. For example `[1, 4, 9]` comes before `[1, 5]`, and `[1, 4]` comes before `[1, 4, 9]`.

**Find that first list.** If no set works, report it.

Write the function `firstPlankList(marks, target)` (in Python and C: `first_plank_list`). It returns the plank numbers; return the single value `-1` when no set works.
