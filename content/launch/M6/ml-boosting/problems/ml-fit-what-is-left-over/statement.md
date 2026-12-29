Predict yield from rain by boosting one-cut stumps on the residuals.

The first guess is the mean of all `y`. Then `M` rounds:

1. The **leftover** of a training farm is $r_i = y_i - F(x_i)$, with $F$ the guess so far.
2. Choose one **cut** $c$. Farms with $x \le c$ are the left side. Each side gets the mean of its leftovers: $a$ left, $b$ right.
3. $F(x)$ grows for **every** rain value by $\text{rate} \cdot a$ when $x \le c$, else by $\text{rate} \cdot b$.

Allowed cuts are the midpoints between neighbouring **different** sorted values of `x`. Take the cut with the smallest mean of $(r_i - \text{mean of its side})^2$. Cuts whose means differ by less than `0.000000001` count as equal; among all equal to the best, take the **smallest**. If all `x` are the same there is no cut, and the guess stays the mean.

**Write `fit_leftovers(x, y, rate, M, ask)`.** `x` and `y` have shape `(n,)`, `ask` holds the rain of `q` other farms. **Return the `q` guesses** after `M` rounds. `x` is not sorted. Do not change the inputs. With 20000 farms and 1000 rounds, a Python loop over farms every round is too slow.
