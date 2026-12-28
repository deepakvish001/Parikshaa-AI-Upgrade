You have `n` rows with `d` numbers each, and row `i` belongs to group `group[i]`, from 0 to `K - 1`. You may keep only **one** number for each row: its shadow $w^\top x$ on a line with direction $w$. A good direction puts the shadows of the groups far apart, while the shadows inside one group stay close together.

Let $n_k$ be the size of group $k$, $\mu_k$ its mean row and $\mu$ the mean of **all** rows. Two matrices measure the two wishes:

$$B = \sum_{k} n_k (\mu_k - \mu)(\mu_k - \mu)^\top$$

$$A = r \cdot I + \sum_{k} \sum_{i \in k} (x_i - \mu_k)(x_i - \mu_k)^\top$$

Here $i \in k$ means the rows of group $k$, $I$ is the identity matrix, and $r > 0$ (`ridge`) is a small number that keeps $A$ invertible even with fewer rows than numbers. The quality of a direction is

$$J(w) = \frac{w^\top B w}{w^\top A w}$$

**Write `best_line(X, group, K, ridge)`.** Find the direction $w$ with the largest $J(w)$. Return three things:

- `w`, scaled to length 1, with the sign that makes its entry of largest absolute value **positive**;
- `J(w)`;
- the `K` shadows of the group means, $w^\top \mu_k$, for groups 0 to `K - 1`.

Do not divide the sums by any count, and do not change the inputs. The answer is always clear. If $v$ is the answer, every other direction $w$ with $w^\top A v = 0$ reaches at most 0.9 times the largest $J$. And no entry of the opposite sign comes within 0.1 percent of the largest absolute value.
