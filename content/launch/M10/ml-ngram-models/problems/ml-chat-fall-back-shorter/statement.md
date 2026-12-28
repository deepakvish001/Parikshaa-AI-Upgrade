In old chats the word after `kal` was `milte` or `subah`, never `chai`. A model of plain shares would call `kal chai` impossible. So every pair that was seen gives away a little, and the words never seen after `kal` divide it, common words getting more.

`C` has shape `(H, V)`: $C_{ab}$ is how often word $b$ came right after the earlier word $a$. `u` has shape `(V,)`: $u_b$ is how often word $b$ came anywhere, and $p(b) = u_b / \sum_j u_j$ is its share. The two come from different chats, so `u` need not match the column sums of `C`. The **discount** $d$ is a number between 0 and 1.

For one row $a$ let $T_a$ be its sum. A word is *seen* if $C_{ab} > 0$ and *unseen* if $C_{ab} = 0$. Let $k_a$ be the number of seen words, and $R_a$ the sum of $p(b)$ over the unseen words. There are three kinds of rows:

- **Nothing seen** ($T_a = 0$): $Q_{ab} = p(b)$ for every word, and $\alpha_a = 1$.
- **Nobody to give to** ($T_a > 0$ and every unseen word has $u_b = 0$, or there is no unseen word): nothing is taken away. $Q_{ab} = C_{ab} / T_a$ and $\alpha_a = 0$.
- **All other rows:** a seen word gets $Q_{ab} = (C_{ab} - d) / T_a$. The amount taken away is given to the unseen words:

$$\alpha_a = \frac{d \cdot k_a / T_a}{R_a} \qquad Q_{ab} = \alpha_a \cdot p(b)$$

Every row of $Q$ adds up to 1.

**Write `fall_back_table(C, u, d)`.** Return the table $Q$ of shape `(H, V)` and the 1-D array $\alpha$ of length `H`. Do not change the inputs.

The program around your function reads the cases and prints the cells that are asked for.
