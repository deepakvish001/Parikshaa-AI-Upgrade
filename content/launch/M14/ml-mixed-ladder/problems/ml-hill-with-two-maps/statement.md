Find the scale, rotation and shift that best map one set of weighted 3D points onto another (weighted Umeyama).

**Write `match_maps(a, b, w)`.** `a`, `b` `(n, 3)`, one stone per row; `w` `(n,)`, $w_i > 0$. Find scale $s \ge 0$, rotation $R$ and shift $t$ minimising

$$E = \sum_i w_i \, \| s\, R\, a_i + t - b_i \|^2$$

$R$ is $3 \times 3$ with $R^\top R = I$ and determinant $+1$: a **mirror image is not allowed**, even if it fits better. $a_i$, $b_i$, $t$ are columns.

**Return `s`, `R`, `t` and the misfit** $\sqrt{E / \sum_i w_i}$ at the best choice.

If all stones share one place on the first map, or on the second, no turn is better: return $s = 0$, $R = I$ and the best $t$. In every other tested case the best answer is unique. Do not change the inputs.
