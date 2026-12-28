A film magazine has a table of stars: one row a critic, one column a film, `0` where the critic has not written yet. One critic never gives more than 3 stars, another never less than 4. A 4 from the first would be praise, a 4 from the second a complaint.

The magazine wants to guess the missing stars. For critic $u$ let $\bar r_u$ be the average of the stars $u$ really gave, and call $d_{vj} = r_{vj} - \bar r_v$ the **deviation** of critic $v$ on film $j$. With $C$ the films that both $u$ and $v$ rated, the likeness of two critics is

$$s(u, v) = \frac{\sum_{j \in C} d_{uj} \, d_{vj}}{\sqrt{\sum_{j \in C} d_{uj}^2} \cdot \sqrt{\sum_{j \in C} d_{vj}^2}}$$

It is 0 when $C$ is empty or the bottom is 0. **Round every $s$ to 9 decimals** and use the rounded value from there on.

To guess film $f$ for critic $u$: among the critics who **rated $f$** and have $s(u, v) > 0$, take the `k` with the largest $s$ (all of them if there are fewer; with equal $s$ the smaller row number goes first). With $N$ these critics,

$$\hat r_{uf} = \bar r_u + \frac{\sum_{v \in N} s(u, v) \, d_{vf}}{\sum_{v \in N} s(u, v)}$$

If $N$ is empty, the guess is $\bar r_u$. If $u$ has rated nothing at all, the guess is the average of **all** stars in the table. At the end, a guess below 1 becomes 1 and one above 5 becomes 5.

**Write `guess_stars(ratings, critic, film, k)`.** `ratings` is a 2-D integer array; `critic` and `film` are 1-D arrays, one entry a question. Return the 1-D array of guesses. Do not change the inputs.
