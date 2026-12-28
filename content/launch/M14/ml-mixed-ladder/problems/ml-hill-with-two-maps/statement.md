Two teams put the same `n` stones of a hill on their own map. Every stone has three numbers on each map. But each team chose its own zero point, its own three directions and its own length for one unit, and both measured with small mistakes. Stone $i$ is $a_i$ on the first map and $b_i$ on the second, and $w_i > 0$ says how much that stone is trusted.

We want to carry the first map onto the second with **one scale** $s \ge 0$, **one turn** $R$ and **one shift** $t$ that make

$$E = \sum_i w_i \, \| s\, R\, a_i + t - b_i \|^2$$

as small as possible. $R$ is a $3 \times 3$ matrix that only turns: $R^\top R = I$ and its determinant is $+1$. A **mirror image is not allowed**, even if it would fit better. The vectors $a_i$, $b_i$ and $t$ are columns here.

**Write `match_maps(a, b, w)`.** `a` and `b` have shape `(n, 3)`, one stone a row, and `w` has shape `(n,)`. Return `s`, `R`, `t` and the **misfit** $\sqrt{E / \sum_i w_i}$ at the best choice.

If all stones have the same place on the first map, or all have the same place on the second, no turn is better than another: then return $s = 0$, $R = I$ and the best $t$ for that. In every other case of the tests the best answer is the only one.

Do not change the inputs. The program around your function reads the cases and prints the results.
