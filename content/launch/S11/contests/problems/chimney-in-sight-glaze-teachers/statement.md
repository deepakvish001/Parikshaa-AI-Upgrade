`n` potters live along one road, numbered `1` to `n` from the start of the road. Potter `i` has a kiln chimney of height `h_i`. A new glaze recipe is known only to potter `1`, and it has to reach everyone.

A potter `i > 1` learns the recipe from one earlier potter `j < i`. This is allowed only if, standing at house `i`, one can still spot chimney `j`: **every chimney strictly between `j` and `i` is strictly shorter than chimney `j`**.

Potter `j` charges `s_j` rupees per lesson, and potter `i` needs `t_i` lessons. So this step costs `s_j · t_i` rupees. The total cost of potter `i` is the total cost of the teacher `j` plus this step. Potter `1` has total cost `0`.

**For every potter, find the smallest possible total cost.**

Write the function `lessonCosts(h, s, t)` (in Python and C: `lesson_costs`) that returns the `n` costs.
