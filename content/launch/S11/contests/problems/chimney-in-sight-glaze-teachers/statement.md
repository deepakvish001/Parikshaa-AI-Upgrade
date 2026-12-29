`n` potters live along a road, numbered `1` to `n`. A glaze recipe known only to potter `1` must reach everyone. **For every potter, find the smallest possible total cost.**

- Potter `i` has a chimney of height `h_i`.
- A potter `i > 1` learns from one earlier potter `j < i`, only if chimney `j` can be seen from house `i`: **every chimney strictly between `j` and `i` is strictly shorter than chimney `j`**.
- Potter `j` charges `s_j` rupees per lesson, and potter `i` needs `t_i` lessons, so this step costs `s_j · t_i` rupees.
- The total cost of potter `i` is the total cost of the teacher `j` plus this step.
- Potter `1` has total cost `0`.

Write the function `lessonCosts(h, s, t)` (in Python and C: `lesson_costs`) that returns the `n` costs.
