Chat words par topic model (LDA) ke collapsed Gibbs sampling sweeps chalao.

`D` chats aur `n` tokens hain. Token `i` chat `doc[i]` mein hai, word `word[i]` (0 se `V - 1`) hai aur topic `topic[i]` (0 se `K - 1`). `pinned[i]` 1 ho to uska topic kabhi nahi badalta, lekin wo **gina jaata hai**.

Ek sweep tokens `i = 0, 1, ..., n - 1` leta hai. Chat $d$ mein word $w$ wale bina pin token ke liye:

1. Use saari counts se nikaalo.
2. **Abhi** ki counts se har topic $k$ ke liye:

$$W_k = (C_{dk} + \alpha_k) \cdot \frac{M_{kw} + \beta}{T_k + V \beta}$$

3. $r = u \cdot (W_0 + \dots + W_{K-1})$. Naya topic sabse chhota $k$ hai jiske liye $W_0 + \dots + W_k > r$.
4. Naye topic ke saath wapas rakho.

$C_{dk}$: chat $d$ ke topic $k$ wale tokens; $M_{kw}$: saari chats mein topic $k$ wale word $w$ ke tokens; $T_k$: topic $k$ wale saare tokens. $u$ sweep `s` ke liye `U[s, i]` hai; pinned token ka number use nahi hota.

**`sweep_topics(doc, word, topic, pinned, D, V, alpha, beta, U)` likho.** `alpha` `(K,)`, `U` `(S, n)`: `S` sweeps karo. Final topics `(n,)` aur final counts se word shares `(K, V)` return karo:

$$\text{share}_{kw} = \frac{M_{kw} + \beta}{T_k + V \beta}$$

Inputs ko mat badalna. Har test mein $r$ topic borders se door rehta hai, to rounding draw nahi badal sakti.
