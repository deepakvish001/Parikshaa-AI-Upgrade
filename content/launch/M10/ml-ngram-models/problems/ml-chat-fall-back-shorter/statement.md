Build a table of next-word probabilities that uses absolute discounting: every seen word pair gives away a little, and the unseen words share it.

- `C`, shape `(H, V)`: $C_{ab}$ is how often word $b$ came right after the earlier word $a$.
- `u`, shape `(V,)`: $u_b$ is how often word $b$ came anywhere. Its share is $p(b) = u_b / \sum_j u_j$. `u` comes from different chats than `C`, so `u` need not match the column sums of `C`.
- `d`: the **discount** $d$, a number between 0 and 1.

For a row $a$, $T_a$ is its sum. A word is *seen* if $C_{ab} > 0$ and *unseen* if $C_{ab} = 0$. $k_a$ is the number of seen words, $R_a$ the sum of $p(b)$ over the unseen words. There are three kinds of rows:

- **Nothing seen** ($T_a = 0$): $Q_{ab} = p(b)$ for every word, and $\alpha_a = 1$.
- **Nobody to give to** ($T_a > 0$ and every unseen word has $u_b = 0$, or there is no unseen word): nothing is taken away. $Q_{ab} = C_{ab} / T_a$ and $\alpha_a = 0$.
- **All other rows:** a seen word gets $Q_{ab} = (C_{ab} - d) / T_a$. What was taken goes to the unseen words:

$$\alpha_a = \frac{d \cdot k_a / T_a}{R_a} \qquad Q_{ab} = \alpha_a \cdot p(b)$$

Every row of $Q$ adds up to 1.

**Write `fall_back_table(C, u, d)`.** Return the table $Q$ of shape `(H, V)` and the 1-D array $\alpha$ of length `H`. Do not change the inputs.

The program around your function reads the cases and prints the cells that are asked for.
