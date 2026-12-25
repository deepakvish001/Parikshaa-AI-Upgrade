A costume room has `m` kinds of costume. It holds `s_j` costumes of kind `j`. The troupe has `n` groups of actors. A group has `c` actors, and each of them fits the same set of kinds. One actor needs one costume.

A set of kinds is written as a `mask`: bit `j - 1` is 1 if kind `j` is in the set.

You get `q` questions. Each gives the mask of a new sort of actor. **Find how many actors of that sort can be hired so that all old and new actors can be dressed at the same time.** If the old actors alone cannot all be dressed, the answer is `-1`. Questions do not affect each other.

Write the function `moreHires(m, stock, groups, asks)` (in Python and C: `more_hires`) that returns one number per question.
