Run collapsed Gibbs sampling sweeps of a topic model (LDA) over chat words.

There are `D` chats and `n` tokens. Token `i` is in chat `doc[i]`, is word `word[i]` (0 to `V - 1`) and has topic `topic[i]` (0 to `K - 1`). If `pinned[i]` is 1 its topic never changes, but it **still counts**.

One sweep takes tokens `i = 0, 1, ..., n - 1`. For an unpinned token in chat $d$ with word $w$:

1. Take it out of all counts.
2. With the counts as they are **now**, for every topic $k$:

$$W_k = (C_{dk} + \alpha_k) \cdot \frac{M_{kw} + \beta}{T_k + V \beta}$$

3. $r = u \cdot (W_0 + \dots + W_{K-1})$. The new topic is the smallest $k$ with $W_0 + \dots + W_k > r$.
4. Put it back with its new topic.

$C_{dk}$: tokens of chat $d$ with topic $k$; $M_{kw}$: tokens of word $w$ with topic $k$ in all chats; $T_k$: all tokens with topic $k$. $u$ is `U[s, i]` for sweep `s`; a pinned token's number is unused.

**Write `sweep_topics(doc, word, topic, pinned, D, V, alpha, beta, U)`.** `alpha` is `(K,)`, `U` `(S, n)`: do `S` sweeps. Return the final topics `(n,)` and word shares from the final counts, `(K, V)`:

$$\text{share}_{kw} = \frac{M_{kw} + \beta}{T_k + V \beta}$$

Do not change the inputs. In every test $r$ stays away from topic borders, so rounding cannot change a draw.
