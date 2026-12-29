Guess missing stars from critics who agree, after removing each critic's own average. One critic never gives more than 3 stars and another never less than 4. The table has a row per critic, a column per film, `0` where not rated.

Let $\bar r_u$ be the average of the stars $u$ really gave, $d_{vj} = r_{vj} - \bar r_v$ the **deviation** of $v$ on film $j$, and $C$ the films both rated:

$$s(u, v) = \frac{\sum_{j \in C} d_{uj} \, d_{vj}}{\sqrt{\sum_{j \in C} d_{uj}^2} \cdot \sqrt{\sum_{j \in C} d_{vj}^2}}$$

It is 0 when $C$ is empty or the bottom is 0. **Round every $s$ to 9 decimals** and use that from there on.

For film $f$ and critic $u$: among critics who **rated $f$** and have $s(u, v) > 0$, take the `k` with largest $s$ (all if fewer; equal $s$: smaller row first). With $N$ these:

$$\hat r_{uf} = \bar r_u + \frac{\sum_{v \in N} s(u, v) \, d_{vf}}{\sum_{v \in N} s(u, v)}$$

If $N$ is empty the guess is $\bar r_u$. If $u$ rated nothing, it is the average of **all** stars in the table. At the end a guess below 1 becomes 1 and one above 5 becomes 5.

**Write `guess_stars(ratings, critic, film, k)`.** `ratings` is a 2-D integer array; `critic`, `film` are 1-D arrays, one entry per question. **Return the 1-D array of guesses.** Do not change the inputs.
