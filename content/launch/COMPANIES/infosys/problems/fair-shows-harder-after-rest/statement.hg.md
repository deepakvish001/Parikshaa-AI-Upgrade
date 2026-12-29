Ek performer ke paas tay kram me `n` shows hain. Show `i` ki difficulty `d[i]` hai aur usse `c[i]` coins milte hain. Wo kuch shows chunti hai aur unhe **list ke kram me** karti hai. **Wo zyada se zyada kitne coins kama sakti hai?**

Har do chune shows jo ek ke baad ek hote hain, pehle `j` phir `i`:

- difficulty **kam se kam `L` aur zyada se zyada `H`** badhe: `L ≤ d[i] - d[j] ≤ H`, aur
- **list ke kam se kam `G` shows unke beech** hon: `i - j - 1 ≥ G`.

Pehle chune show par koi shart nahi. Wo sirf ek show bhi chun sakti hai.

Function `maxCoins(n, L, H, G, d, c)` likho (Python aur C me: `max_coins`) jo ye total lautaye.
