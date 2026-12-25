Ek street performer ke paas village fair ke liye `n` shows ki list hai, tay kram me. Show `i` ki difficulty `d[i]` hai aur usse `c[i]` coins milte hain.

Wo kuch shows chunti hai aur unhe **list ke kram me** karti hai. Har do shows ke liye jo wo ek ke baad ek karti hai, pehle `j` phir `i`:
- difficulty **kam se kam `L` aur zyada se zyada `H`** badhni chahiye: `L ≤ d[i] - d[j] ≤ H`, aur
- use aaram chahiye: **list ke kam se kam `G` shows unke beech** hone chahiye, yaani `i - j - 1 ≥ G`.

Pehle chune show par koi shart nahi. Wo sirf ek show bhi chun sakti hai.

**Wo zyada se zyada kitne coins kama sakti hai?**

Function `maxCoins(n, L, H, G, d, c)` likho (Python aur C me: `max_coins`) jo ye total lautaye.
