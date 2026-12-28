For `n` farms we know the rain `x` in millimetres and the yield `y` in quintals. We want to guess the yield of other farms from their rain. Our guess starts very simple and is mended again and again.

The first guess is the same for every farm: the mean of all `y`. Then come `M` rounds. In each round:

1. The **leftover** of a training farm is $r_i = y_i - F(x_i)$, where $F$ is the guess so far.
2. Choose one **cut** $c$. Farms with $x \le c$ are the left side, the others the right side. Each side gets the mean of its leftovers: $a$ on the left, $b$ on the right.
3. The guess changes for **every** rain value: $F(x)$ grows by $\text{rate} \cdot a$ when $x \le c$, and by $\text{rate} \cdot b$ otherwise.

The allowed cuts are the midpoints between two neighbouring **different** values of `x` in sorted order. Take the cut with the smallest mean of $(r_i - \text{mean of its side})^2$ over the training farms. Two cuts whose means differ by less than `0.000000001` count as equal; among all cuts that are equal to the best one, take the **smallest** cut. If all `x` are the same there is no cut, and the guess stays the mean.

**Write `fit_leftovers(x, y, rate, M, ask)`.** `x` and `y` have shape `(n,)`, `ask` holds the rain of `q` other farms. Return the `q` guesses after `M` rounds. The rows of `x` are not sorted. Do not change the inputs. With 20000 farms and 1000 rounds, a Python loop over the farms in every round is too slow.

The program around your function reads the cases and prints the results.
