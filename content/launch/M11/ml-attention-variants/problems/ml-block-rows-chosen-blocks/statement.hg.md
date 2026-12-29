Aisi attention nikaalo jisme token sirf un **blocks** ke tokens sunta hai jinhe uska block sun sakta hai.

Lamba text `b` tokens ke blocks me kata hai, numbering 0 se. Aakhri block chhota ho sakta hai. Block `i` sunta hai:

- khud block `i`, aur uske padosi `i - 1` aur `i + 1` jab wo maujood hon,
- text ke pehle `g` blocks (`g` se kam blocks hon to saare),
- har diye gaye pair `(i, j)` ke liye block `j`. Pair ek hi taraf chalta hai: isse block `j` block `i` ko nahi sunta.

In me se ek se zyada tareekon se naam liya gaya block phir bhi **ek baar** suna jaata hai. $H(t)$ wo saare tokens hain jo token $t$ sunta hai. Query $q_t$, keys $k_s$, values $v_s$ aur query size $d$ ke saath token $t$ ka output hai

$$o_t = \sum_{s \in H(t)} \frac{\exp(q_t \cdot k_s / \sqrt{d})}{\sum_{u \in H(t)} \exp(q_t \cdot k_u / \sqrt{d})} \, v_s$$

**`chosen_block_attention(Q, K, V, b, g, pairs)` likho.** `Q` aur `K` ki shape `(n, d)` hai, `V` ki `(n, m)`, `pairs` `(p, 2)` shape ka integer array hai aur `p` 0 bhi ho sakta hai. **Outputs return karo**, shape `(n, m)`. Aur koi mask nahi: token baad wale tokens bhi sun sakta hai.

Sabse bade tests me `n` by `n` numbers ki table memory limit me nahi aati, aur saare suni gayi pairs par plain Python loop bahut slow hai.
