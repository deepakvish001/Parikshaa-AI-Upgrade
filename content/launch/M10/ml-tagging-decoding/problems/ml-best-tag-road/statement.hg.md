Ek song archive line ke har word par `K` tags mein se ek lagata hai: singer, raag, jagah waghera. Line "Gauri sang Gauri" mein ek word singer hai aur doosra raag. Akela word ye tay nahi kar sakta; uske padosi kar sakte hain.

Model scores deta hai. Ye logs hain, isliye **jode** jaate hain, aur bada behtar hai. `n` words ki line aur tags ke ek chunaav $y_0, \dots, y_{n-1}$ (ek **raasta**) ka total hai

$$S(y) = start(y_0) + \sum_{i=0}^{n-1} emit(i, y_i) + \sum_{i=1}^{n-1} move(y_{i-1}, y_i) + end(y_{n-1})$$

Yahan `emit[i, b]` batata hai ki tag `b` word `i` par kitna theek baithta hai, aur `move[a, b]` ki tag `a` ke baad tag `b` kitna theek hai: row pehle wala tag hai, column baad wala.

**`best_road(emit, move, start, end)` likho.** Shapes `(n, K)`, `(K, K)`, `(K,)` aur `(K,)` hain. Sabse bada total aur uska raasta return karo, `0` se `K-1` tak ke `n` tag numbers ka array.

**Ties.** Agar kai raaston ka total sabse bada ho, to unhe **aakhri** word se compare karo: wo raasta lo jiska aakhri tag sabse chhota ho; unmein se wo jiska uske pehle wala tag sabse chhota ho; aise hi pehle word tak. Har score 0.25 ka multiple hai, isliye sums exact hain aur barabar total sach mein barabar hain.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
