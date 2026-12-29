Centre each film's scores around its average and build the covariance table between films.

`scores` has a row per member ($n$) and a column per film. $x_{ia}$ is member $i$'s score for film $a$ (0 to 100), $m_a$ the average of column $a$:

$$c_{ia} = x_{ia} - m_a$$

For films $a$ and $b$ the spread table holds

$$S_{ab} = \frac{1}{n - 1} \sum_{i=1}^{n} c_{ia} \, c_{ib}$$

**Write `around_average(scores)`.** `scores` is a 2-D `int64` array of shape $(n, d)$. **Return three arrays:** the averages $(d,)$, the centred scores $(n, d)$, and the spread table $(d, d)$. With a single member return a spread table of zeros. Do not change `scores`.
