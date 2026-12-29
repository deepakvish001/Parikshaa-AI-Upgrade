Train an actor (the player) and a critic (the coach) together, updating both after **every single hop**.

**Write `play_and_learn(X, nxt, rew, theta, w, start, u, alpha, beta, gamma)`.** Stone `s` has features `X[s]` ($x$). `theta`: one row per feature, one column per hop. Make one hop for every number in `u`.

$$p = \text{softmax}(x^\top \theta) \qquad v(s) = x \cdot w$$

For one hop from stone `s` with the next number `u`:

1. The hop `a` is the **first** with $p_0 + \dots + p_a > u$.
2. It earns `rew[s][a]` ($r$) and leads to `nxt[s][a]` ($s'$). `-1` means the game ends, and then $v(s') = 0$.
3. $\delta = r + \gamma \cdot v(s') - v(s)$.
4. $w \leftarrow w + \beta \cdot \delta \cdot x$.
5. $\theta \leftarrow \theta + \alpha \cdot \gamma^k \cdot \delta \cdot \nabla_\theta \log p_a$, with $k$ the number of hops made **earlier in this game**.

Everything in one hop uses the weights from **before** the hop. When a game ends, the next hop starts a new game at stone `start`.

**Return the final `theta`, the final `w` and the number of games that ended.** Do not change the inputs. Scores can be as large as 1000.
