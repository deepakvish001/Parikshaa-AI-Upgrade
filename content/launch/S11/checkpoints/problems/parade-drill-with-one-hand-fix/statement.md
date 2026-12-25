At the police academy, `n` cadets stand in a row. Each cadet faces one of `m` marks on the ground, numbered `0` to `m − 1` around a circle.

The drill has one command. The sergeant picks a cadet `j` with a neighbour on both sides (`2 ≤ j ≤ n − 1`). Cadet `j` turns **2 marks back**, and cadets `j − 1` and `j + 1` each turn **1 mark forward**. After mark `m − 1` comes mark `0`. The command can be used any number of times.

The cadets now face `a` and must face `b`. Besides the commands, the sergeant may set **exactly one cadet by hand** to any mark (also to the mark he already has).

**For how many cadets `i` is it possible to reach `b` when `i` is the cadet set by hand? Also give the smallest such `i`.**

Write the function `countCadets(n, m, a, b)` (in Python and C: `count_cadets`).
