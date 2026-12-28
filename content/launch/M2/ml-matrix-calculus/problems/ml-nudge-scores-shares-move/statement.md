A canteen app gives each of `k` dishes a score. The part of the screen that dish $i$ gets is its **share**:

$$p_i = \frac{\exp(z_i / \tau)}{\sum_j \exp(z_j / \tau)}$$

Here $z_i$ is the score and $\tau$ (tau) is a number above 0: a small $\tau$ gives nearly everything to the best dish, a large one spreads the screen evenly.

Tomorrow all scores will move a little in a known direction: score $i$ moves at the speed $v_i$. So after a tiny time $\epsilon$ the scores are $z + \epsilon v$. How fast does each share move at the start?

$$c_i = \frac{d}{d\epsilon}\, p_i(z + \epsilon v) \quad \text{at } \epsilon = 0$$

**Write `shares_and_change(Z, V, tau)`.** `Z` and `V` are float arrays of shape `(n, k)`. Each row is one screen with its own `k` dishes; rows have nothing to do with each other. `tau` is one float for all rows. Return two arrays of shape `(n, k)`: the shares, and the speeds $c$ of the shares.

A screen can have 20000 dishes, so a table of dish against dish does not fit in memory. Scores can be as large as 1000. Do not change the inputs. The program around your function reads the cases and prints the results.
