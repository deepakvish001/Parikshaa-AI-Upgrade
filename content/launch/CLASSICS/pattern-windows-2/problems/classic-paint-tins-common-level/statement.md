Meena's paint shop has `n` tins in a row. Tin `i` holds `a[i]` spoons of paint. In one step she adds one spoon to a tin, or takes one spoon out of a tin.

Her customers suggest `q` different levels. For each level `x`, she wants to know the price of making **every** tin hold exactly `x` spoons. Each question is separate: the tins are not really changed.

**For every query `x`, return the smallest total number of steps that makes all tins hold `x` spoons.**

Write the function `levelSteps(a, queries)` (in Python and C: `level_steps`) that returns one number for each query, in the order given.
