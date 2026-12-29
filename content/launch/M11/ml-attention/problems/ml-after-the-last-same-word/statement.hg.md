Ek attention layer ki chaar matrices haath se chuno (bina training) taaki wo us word ka andaaza de jo abhi wale word ki **sabse haal ki pichhli** jagah ke **theek baad** aaya tha. Word pehle kabhi na aaya ho, to andaaza khud wahi word hai. "tea milk sugar tea" me doosri "tea" ke baad andaaza "milk" hai. "tea tea" me "tea".

Layer fixed hai aur function ke aas paas ke program me hai.

**Input table.** Words 0 se `words - 1` tak ke numbers hain, aur text me zyada se zyada `longest` words. Table $X$ ki row `i` me $D = 2 \cdot \text{words} + \text{longest}$ numbers hain, teen blocks saath saath. Sab 0 hain, sirf ye 1:

- block 1, `words` columns: jagah `i` ke word par 1
- block 2, `words` columns: jagah `i - 1` ke word par 1; jagah 0 ke liye poora block 0
- block 3, `longest` columns: jagah `i` par 1, 0 se gina

**Layer**, jahan $d$ $W_{Q}$ ke columns ki ginti hai:

$$Q = X W_Q \qquad K = X W_K \qquad V = X W_V$$

$$A = \text{softmax}\left(\frac{Q K^\top}{\sqrt{d}}\right) \qquad R = A V W_O$$

Softmax har row par chalta hai, aur jagah `i` sirf jagahen $j \le i$ sunti hai, khud ko bhi. Jagah `i` ka andaaza $R$ ki row `i` ke sabse bade number ka column hai (kai barabar hon to sabse chhota column).

**`wire_layer(words, longest)` likho.** `WQ, WK, WV, WO` return karo: `(D, d)`, `(D, d)`, `(D, e)` aur `(e, words)` shape ke float arrays. `d` aur `e` tum chuno, har ek 1 se `D` tak. Har entry `-1000000` aur `1000000` ke beech ho. Wahi chaar matrices 1 se `longest` words wale **har** text me sahi andaaza dein; texts tumhe nahi dikhte.
