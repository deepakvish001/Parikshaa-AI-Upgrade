Ek cab app ke paas apne chat helper ke kai versions hain. Unki jodiyan duels mein milti hain, par har jodi barabar baar nahi mili, aur kuch versions sirf kamzor rivals se mile. Har version ki ek chhupi **strength** hai, ek real number, aur version $i$ version $j$ ko is chance se harata hai

$$P(i \text{ beats } j) = \frac{1}{1 + \exp(-(s_i - s_j))}$$

`wins[i, j]` batata hai ki $i$ ne $j$ ko kitni baar haraya; tie dono ke liye 0.5 gina gaya. Diagonal 0 hai.

Jo version kabhi nahi hara, uski strength anant ho jaati. Isliye ek **house helper** bhi hai jiski strength 0 par fix hai. Hum maan lete hain ki har version ne asli duels ke alawa house se `a` duels jeete hain aur `a` duels haare hain.

Fit ki hui strengths poore record ko, maane hue duels samet, sabse zyada likely banati hain:

$$L(s) = \sum_{i \ne j} \text{wins}_{ij} \cdot \log P(i \text{ beats } j) + a \sum_i \left( \log P(i \text{ beats house}) + \log P(\text{house beats } i) \right)$$

Sabse achha $s$ theek ek hi hai. Wo kitna pakka hai? Maano $H$ sabse achhe $s$ par $-L$ ke second derivatives ka matrix hai, har version ki ek row aur ek column (house ki koi nahi, kyunki uski strength fix hai). Version $i$ ka **doubt** hai

$$d_i = \sqrt{(H^{-1})_{ii}}$$

**`hidden_strength(wins, a)` likho.** `wins` `(k, k)` shape ka float array hai. Strengths ka array aur doubts ka array return karo. Log natural hain. Inputs ko mat badalna.
