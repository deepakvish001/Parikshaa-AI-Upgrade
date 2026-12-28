Ek hostel mein `D` group chats hain. Unke har word par 0 se `K - 1` tak ka ek **topic** hai, shuru mein bas mota andaaza. Ek sweep words par chalta hai aur baaki words ko dekh kar har topic dobara nikalta hai. Kuch sweeps ke baad saath wale words ek hi topic mein aa jaate hain.

Words ki `n` jagah hain, inhe tokens kehte hain. Token `i` chat `doc[i]` mein hai, uska word `word[i]` hai (0 se `V - 1`) aur topic `topic[i]`. Kuch tokens kisi insaan ne check kiye hain: `pinned[i]` 1 ho to topic kabhi nahi badalta, par token baaki sab ki tarah **gina jaata hai**.

Ek sweep tokens ko `i = 0, 1, ..., n - 1` ke kram mein leta hai. Jo token pinned nahi hai, chat $d$ mein word $w$ ke saath, uske liye:

1. Token ko saari ginti se hatao.
2. **Abhi** ki ginti se har topic $k$ ka weight nikalo:

$$W_k = (C_{dk} + \alpha_k) \cdot \frac{M_{kw} + \beta}{T_k + V \beta}$$

3. Maano $r = u \cdot (W_0 + \dots + W_{K-1})$. Naya topic wo sabse chhota $k$ hai jiske liye $W_0 + \dots + W_k > r$.
4. Token ko naye topic ke saath ginti mein wapas daalo.

Yahan $C_{dk}$ chat $d$ ke un tokens ki ginti hai jinka topic $k$ hai, $M_{kw}$ saari chats mein word $w$ ke un tokens ki ginti jinka topic $k$ hai, aur $T_k$ topic $k$ ke saare tokens ki ginti. Random number $u$ sweep `s` aur token `i` ke liye `U[s, i]` hai; pinned token ka number kaam nahi aata.

**`sweep_topics(doc, word, topic, pinned, D, V, alpha, beta, U)` likho.** `alpha` ki shape `(K,)` hai, `U` ki shape `(S, n)`: `S` sweeps karo. Final topics return karo, shape `(n,)`, aur final ginti se topics ke word shares, shape `(K, V)`:

$$\text{share}_{kw} = \frac{M_{kw} + \beta}{T_k + V \beta}$$

Inputs ko mat badalna. Har test mein $r$ topics ke borders se door rehta hai, isliye rounding se koi draw nahi badalta.
