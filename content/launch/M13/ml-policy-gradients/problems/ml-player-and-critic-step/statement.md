Tara made a small board game: a token hops from stone to stone over a river. Two learners share the work. The **player** picks the hops. The **coach** guesses how many points are still to come from a stone. After **every single hop** both learn from it.

Stone `s` is described by the numbers `X[s]`, called $x$. The player scores the hops with the table `theta` (one row a feature, one column a hop) and turns the scores into chances. The coach's guess is $v(s)$.

$$p = \text{softmax}(x^\top \theta) \qquad v(s) = x \cdot w$$

For one hop from stone `s`, with the next number `u`:

1. The chosen hop `a` is the **first** one for which $p_0 + \dots + p_a > u$.
2. The hop earns `rew[s][a]`, called $r$, and leads to `nxt[s][a]`, called $s'$. The value `-1` means that the game ends, and then $v(s') = 0$.
3. The **surprise** is $\delta = r + \gamma \cdot v(s') - v(s)$.
4. The coach learns: $w \leftarrow w + \beta \cdot \delta \cdot x$.
5. The player learns: $\theta \leftarrow \theta + \alpha \cdot \gamma^k \cdot \delta \cdot \nabla_\theta \log p_a$. Here $k$ is the number of hops made **earlier in this same game**.

Everything in one hop ($p$, both guesses, $\delta$) uses the weights from **before** the hop. When a game ends, the next hop starts a new game at stone `start`.

**Write `play_and_learn(X, nxt, rew, theta, w, start, u, alpha, beta, gamma)`.** Make one hop for every number in `u`. Return the final `theta`, the final `w` and the number of games that ended. Do not change the inputs. Scores can be as large as 1000.

The program around your function reads the cases and prints the results.
