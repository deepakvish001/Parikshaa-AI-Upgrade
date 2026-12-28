A hostel has `D` group chats. Every word in them carries a **topic** from 0 to `K - 1`, at first a rough guess. A sweep walks over the words and draws each topic again, looking at the other words. After some sweeps, words that belong together share a topic.

There are `n` word places, called tokens. Token `i` stands in chat `doc[i]`, is word `word[i]` (0 to `V - 1`) and has topic `topic[i]`. Some tokens were checked by a person: if `pinned[i]` is 1, the topic never changes, but the token **still counts** like any other.

One sweep takes the tokens in the order `i = 0, 1, ..., n - 1`. For a token that is not pinned, in chat $d$ with word $w$:

1. Take the token out of all counts.
2. With the counts as they are **now**, work out a weight for every topic $k$:

$$W_k = (C_{dk} + \alpha_k) \cdot \frac{M_{kw} + \beta}{T_k + V \beta}$$

3. Let $r = u \cdot (W_0 + \dots + W_{K-1})$. The new topic is the smallest $k$ with $W_0 + \dots + W_k > r$.
4. Put the token back into the counts with its new topic.

Here $C_{dk}$ is the number of tokens of chat $d$ with topic $k$, $M_{kw}$ the number of tokens of word $w$ with topic $k$ in all chats, and $T_k$ the number of all tokens with topic $k$. The random number $u$ is `U[s, i]` for sweep `s` and token `i`; a pinned token's number is not used.

**Write `sweep_topics(doc, word, topic, pinned, D, V, alpha, beta, U)`.** `alpha` has shape `(K,)`, `U` has shape `(S, n)`: do `S` sweeps. Return the final topics, shape `(n,)`, and the word shares of the topics from the final counts, shape `(K, V)`:

$$\text{share}_{kw} = \frac{M_{kw} + \beta}{T_k + V \beta}$$

Do not change the inputs. In every test $r$ stays away from the borders between topics, so rounding cannot change a draw.
