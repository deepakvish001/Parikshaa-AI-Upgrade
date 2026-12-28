In food chats `jamun` comes very often, but nearly always after `gulab`. `chai` comes less often, but after all sorts of words. When a new word like `kadak` turns up, which of the two is the better guess for what follows? How often a word came is the wrong question; with **how many different** earlier words it came is the right one.

The chats are given as `M` pairs: word `later[i]` came right after word `earlier[i]`. Earlier words have ids `0` to `H - 1`, later words `0` to `V - 1`. Let

- $C_{ab}$ be how many of the pairs are $(a, b)$, and $T_a$ how many begin with $a$;
- $f_b$ be the number of **different** $a$ with $C_{ab} > 0$: the friends of $b$;
- $F$ be the sum of all $f_b$, and $K$ the number of words with $f_b > 0$.

First every later word gets a base share. It loses $e$ friends, if it has any, and what is taken is divided equally among all `V` words:

$$g(b) = \frac{\max(f_b - e, 0)}{F} + \frac{e \cdot K}{F} \cdot \frac{1}{V}$$

Then each pair pays a discount that depends on its count. `d` holds three numbers: $\delta(1) = d_0$, $\delta(2) = d_1$, $\delta(c) = d_2$ for every $c \ge 3$, and $\delta(0) = 0$. What a row pays is given back by the base shares:

$$\lambda_a = \frac{\sum_b \delta(C_{ab})}{T_a} \qquad P_{ab} = \frac{C_{ab} - \delta(C_{ab})}{T_a} + \lambda_a \cdot g(b)$$

If nothing was seen after $a$ ($T_a = 0$), then $\lambda_a = 1$ and $P_{ab} = g(b)$. If there are no pairs at all, $g(b) = 1/V$. Every row of $P$ adds up to 1.

**Write `friends_table(earlier, later, H, V, d, e)`.** Return the table $P$ of shape `(H, V)` and the 1-D array $\lambda$ of length `H`. Do not change the inputs.

The program around your function reads the cases and prints the cells that are asked for.
