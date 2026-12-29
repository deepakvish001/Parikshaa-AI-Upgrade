Return the softmax shares of each row of scores, and how fast each share moves when the scores move along `V`.

The **share** of dish $i$ is

$$p_i = \frac{\exp(z_i / \tau)}{\sum_j \exp(z_j / \tau)}$$

with score $z_i$ and temperature $\tau > 0$. All scores move at speeds $v_i$, so after a tiny time $\epsilon$ they are $z + \epsilon v$. Find

$$c_i = \frac{d}{d\epsilon}\, p_i(z + \epsilon v) \quad \text{at } \epsilon = 0$$

**Write `shares_and_change(Z, V, tau)`.** `Z` and `V` are float arrays of shape `(n, k)`; each row is a separate screen with its own `k` dishes. `tau` is one float for all rows.

**Return two arrays of shape `(n, k)`:** the shares, and the speeds $c$.

A screen can have 20000 dishes, so a dish by dish table does not fit in memory. Scores can be as large as 1000. Do not change the inputs. The surrounding program reads the cases and prints the results.
