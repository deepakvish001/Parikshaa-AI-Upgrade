A college film club asks every member to score the same films from 0 to 100. Some films are loved by all, so their raw scores are high for everybody. The club wants to see only how each member **differs from the average** of a film, and which films rise and fall together.

`scores` has one row for each member and one column for each film. Here $n$ is the number of members, $x_{ia}$ is the score of member $i$ for film $a$, and $m_a$ is the average of column $a$. The centred score is

$$c_{ia} = x_{ia} - m_a$$

The spread table has one row and one column for each film. For films $a$ and $b$ it holds

$$S_{ab} = \frac{1}{n - 1} \sum_{i=1}^{n} c_{ia} \, c_{ib}$$

**Write `around_average(scores)`.** `scores` is a 2-D array of whole numbers (dtype `int64`) of shape $(n, d)$. Return three arrays: the averages, shape $(d,)$; the centred scores, shape $(n, d)$; and the spread table, shape $(d, d)$. With a single member nothing can vary: return a spread table of zeros. Do not change `scores`.

The program around your function reads the cases and prints the results.
