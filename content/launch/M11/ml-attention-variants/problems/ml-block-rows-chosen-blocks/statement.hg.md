Ek lamba text `b` tokens ke **blocks** mein kata hai, ginti 0 se. Aakhri block chhota ho sakta hai. Token poora text nahi sunta. Wo un blocks ke saare tokens sunta hai jinhe uska apna block sun sakta hai. Block `i` sunta hai:

- khud block `i`, aur uske padosi `i - 1` aur `i + 1`, agar wo hain,
- text ke pehle `g` blocks (saare blocks, agar `g` se kam hain),
- har diye gaye pair `(i, j)` ke liye block `j`. Pair ek hi taraf chalta hai: isse block `j` ko block `i` sunne ko nahi milta.

Jo block inmein se ek se zyada tareekon se aata hai, wo phir bhi **ek hi baar** suna jaata hai. $H(t)$ un saare tokens ka set hai jinhe token $t$ sunta hai. Query $q_t$, keys $k_s$, values $v_s$ aur query size $d$ ke saath token $t$ ka output hai

$$o_t = \sum_{s \in H(t)} \frac{\exp(q_t \cdot k_s / \sqrt{d})}{\sum_{u \in H(t)} \exp(q_t \cdot k_u / \sqrt{d})} \, v_s$$

**`chosen_block_attention(Q, K, V, b, g, pairs)` likho.** `Q` aur `K` ka shape `(n, d)` hai, `V` ka `(n, m)`, `pairs` integer array hai jiska shape `(p, 2)` hai aur `p` 0 ho sakta hai. Outputs return karo, shape `(n, m)`. Aur koi mask nahi hai: token apne baad wale tokens bhi sun sakta hai. Sabse bade tests mein memory limit `n` by `n` numbers ki table ke liye chhoti hai, aur saare sune jaane wale pairs par seedha Python loop bahut dheema hai.
