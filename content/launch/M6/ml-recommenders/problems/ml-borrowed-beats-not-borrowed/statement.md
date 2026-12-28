A hostel has a shelf of comics. The warden knows only who took which comic, nothing else. A comic left on the shelf is not disliked, it may just be unseen. So he does not ask "how much does Meena like it?" but only "should this comic stand **before** that one for her?"

Student $u$ has a row $p_u$ of `f` numbers, comic $i$ a row $q_i$, and the score is $p_u \cdot q_i$. A **lesson** is a triple $(u, i, j)$: student $u$ took $i$ and left $j$. With the lead $x = p_u \cdot q_i - p_u \cdot q_j$ its loss is $-\log \sigma(x)$, where $\sigma(x) = \frac{1}{1 + \exp(-x)}$ and log is the natural one. Each lesson moves three rows, one lesson after the other in the given order. Let $g = 1 - \sigma(x)$. Then

$$p_u \leftarrow p_u + \text{rate} \cdot (g \, (q_i - q_j) - \text{reg} \cdot p_u)$$

$$q_i \leftarrow q_i + \text{rate} \cdot (g \, p_u - \text{reg} \cdot q_i), \quad q_j \leftarrow q_j + \text{rate} \cdot (-g \, p_u - \text{reg} \cdot q_j)$$

All right sides, also $g$, use the numbers from **before** this lesson.

**Write `learn_order(P, Q, lessons, rate, reg, took)`.** `lessons` has shape `(s, 3)`, and `took` is a table of 0 and 1 with shape `(students, comics)`. Go through the lessons once. Return four things:

1. the new `P`,
2. the new `Q`,
3. the mean loss of the lessons, each measured just **before** its own move, without the penalty,
4. the **order score** with the new numbers. For one student look at every pair of a taken and a left comic in `took`: 1 point if the taken one has the higher score, half a point if the two scores differ by at most `0.000000001`, else 0. The student's value is the mean over these pairs. The order score is the mean over the students who have at least one taken and one left comic; if there is none, it is 0.5.

The lead $x$ can be as low as −1000 or as high as 1000, and the loss must still be right. Do not change the inputs.
