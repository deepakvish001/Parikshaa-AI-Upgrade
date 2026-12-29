Learn recommendations from who took which comic, by ranking a taken comic above a left one.

Student $u$ has a row $p_u$ of `f` numbers, comic $i$ a row $q_i$, score $p_u \cdot q_i$. A **lesson** $(u, i, j)$: $u$ took $i$, left $j$. With lead $x = p_u \cdot q_i - p_u \cdot q_j$ its loss is $-\log \sigma(x)$, $\sigma(x) = \frac{1}{1 + \exp(-x)}$, natural log. Lessons are applied one by one in order. Let $g = 1 - \sigma(x)$:

$$p_u \leftarrow p_u + \text{rate} \cdot (g \, (q_i - q_j) - \text{reg} \cdot p_u)$$

$$q_i \leftarrow q_i + \text{rate} \cdot (g \, p_u - \text{reg} \cdot q_i), \quad q_j \leftarrow q_j + \text{rate} \cdot (-g \, p_u - \text{reg} \cdot q_j)$$

All right sides, also $g$, use the numbers from **before** this lesson.

**Write `learn_order(P, Q, lessons, rate, reg, took)`.** `lessons` has shape `(s, 3)`, `took` is 0/1 of shape `(students, comics)`. One pass. **Return four things:**

1. the new `P`;
2. the new `Q`;
3. the mean loss of the lessons, each measured just **before** its move, without the penalty;
4. the **order score** with the new numbers. For a student, over every pair of a taken and a left comic in `took`: 1 point if the taken one scores higher, half if the scores differ by at most `0.000000001`, else 0; the value is the mean over pairs. The score is the mean over students with at least one taken and one left comic; if none, 0.5.

$x$ can be as low as −1000 or as high as 1000, and the loss must still be right. Do not change the inputs.
