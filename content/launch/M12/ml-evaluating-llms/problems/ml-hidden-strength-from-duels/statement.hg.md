Duel results se chat helper ke har version ki chhupi **strength** fit karo (Bradley-Terry), aur batao har ek kitni pakki hai.

Version $i$ version $j$ ko is chance se haraata hai

$$P(i \text{ beats } j) = \frac{1}{1 + \exp(-(s_i - s_j))}$$

`wins[i, j]` batata hai $i$ ne $j$ ko kitni baar haraya; tie dono ke liye 0.5 gina gaya. Diagonal 0 hai. Har pair barabar baar nahi mila.

Kabhi na haara version anant strength paata. Isliye ek **house helper** bhi hai jiski strength 0 par fixed hai. Hum maante hain ki har version ne asli duels ke alawa house ke khilaaf `a` jeete aur `a` haare.

Fit ki strengths poore record ko (maane hue duels samet) sabse mumkin banati hain:

$$L(s) = \sum_{i \ne j} \text{wins}_{ij} \cdot \log P(i \text{ beats } j) + a \sum_i \left( \log P(i \text{ beats house}) + \log P(\text{house beats } i) \right)$$

Theek ek best $s$ hai. $H$ best $s$ par $-L$ ke second derivatives ki matrix ho, har version ki ek row aur column (house ki nahi, uski strength fixed hai). Version $i$ ka **doubt** hai

$$d_i = \sqrt{(H^{-1})_{ii}}$$

**`hidden_strength(wins, a)` likho.** `wins` `(k, k)` shape ka float array hai. Strengths ka array aur doubts ka array return karo. Logs natural hain. Inputs ko mat badalna.
