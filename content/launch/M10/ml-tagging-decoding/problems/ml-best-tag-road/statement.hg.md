Har shabd ke scores aur tag-se-tag scores se ek line ka sabse bade total score wala tag sequence nikaalo. Har shabd ko `K` tags me se ek milta hai.

Scores logs hain, isliye **jode** jaate hain, aur bada behtar hai. `n` shabdon ki line aur tags $y_0, \dots, y_{n-1}$ (ek **road**) ka total hai

$$S(y) = start(y_0) + \sum_{i=0}^{n-1} emit(i, y_i) + \sum_{i=1}^{n-1} move(y_{i-1}, y_i) + end(y_{n-1})$$

`emit[i, b]` batata hai ki tag `b` shabd `i` par kitna jamta hai. `move[a, b]` batata hai ki tag `b` tag `a` ke baad kitna jamta hai: row pehle wala tag, column baad wala.

**`best_road(emit, move, start, end)` likho.** Shapes `(n, K)`, `(K, K)`, `(K,)` aur `(K,)` hain. **Sabse bada total aur uski road return karo**, `0` se `K-1` tak ke `n` tag numbers ka array.

**Ties.** Kai roads ka total sabse bada ho, to **aakhri** shabd se compare karo: wo road lo jiska aakhri tag sabse chhota hai; unme se wo jiska doosra aakhri tag sabse chhota; aur aise hi pehle shabd tak. Har score 0.25 ka multiple hai, isliye jod exact hain aur barabar total sach me barabar hain.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
