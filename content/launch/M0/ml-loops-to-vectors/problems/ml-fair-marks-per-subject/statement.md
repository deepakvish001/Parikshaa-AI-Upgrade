The Maths paper was hard and the Drawing paper was easy, so 50 in Maths may be better work than 80 in Drawing. To compare fairly, the teacher changes every mark in two steps, **one subject at a time**:

1. Take away the subject's average mark.
2. Divide by the subject's **range**: its highest mark minus its lowest mark.

$$f_{ij} = \frac{x_{ij} - mean_j}{max_j - min_j}$$

Here $x_{ij}$ is the mark of child $i$ in subject $j$, and $mean_j$, $max_j$ and $min_j$ are the average, highest and lowest mark of subject $j$. A fair mark above 0 means "better than the class average".

If all children have the same mark in a subject, its range is 0. Then every fair mark of that subject is `0`.

**New word: broadcasting.** The table has shape `(n, d)`, but the averages have shape `(d,)`: one number for each subject. NumPy can still work with both together. It compares the two shapes **from the right**: `d` meets `d`, so they fit, and the single row of `d` numbers is used again for each of the `n` rows. This reuse is called broadcasting.

**Write `fair_marks(marks)`.** `marks` is an array of shape `(n, d)`: `n` children and `d` subjects. Return the fair marks as an array of the same shape.

The program around your function reads the cases and prints the results.
