Class ek khel khelti hai. Ek student ek ke baad ek words bolta hai, aur har word ke baad baaki log agla word guess karte hain. Unka rule: **sabse nazdeek ki pichhli** jagah dhoondho jahan yahi word bola gaya tha, aur jo word uske **turant baad** aaya tha wahi guess karo. Agar word pehle kabhi nahi bola gaya, to wahi word dobara guess karo.

"tea milk sugar tea" mein doosre "tea" ke baad guess "milk" hai. "tea tea" mein doosre "tea" ke baad guess "tea" hai.

Ek attention layer ye khel bina kisi training ke khel sakti hai, agar uski chaar matrices sahi chuni jaayein. Unhe tum haath se chunoge. Layer tay hai aur function ke aas paas ke program mein likhi hai.

**Input table.** Words 0 se `words - 1` tak ke numbers hain, aur ek text mein zyada se zyada `longest` words hote hain. Table $X$ ki row `i` mein $D = 2 \cdot \text{words} + \text{longest}$ numbers hain, teen blocks saath-saath. In 1 ko chhod kar sab 0 hain:

- block 1, `words` columns: jagah `i` ke word par 1
- block 2, `words` columns: jagah `i - 1` ke word par 1; jagah 0 ke liye ye block poora 0 hai
- block 3, `longest` columns: jagah `i` par 1, ginti 0 se

**Layer**, jahan $d$ matrix $W_{Q}$ ke columns ki ginti hai:

$$Q = X W_Q \qquad K = X W_K \qquad V = X W_V$$

$$A = \text{softmax}\left(\frac{Q K^\top}{\sqrt{d}}\right) \qquad R = A V W_O$$

Softmax har row ke saath chalta hai, aur jagah `i` sirf jagahon $j \le i$ ko sunti hai, khud ko bhi. Jagah `i` ka guess wo column hai jisme $R$ ki row `i` ka sabse bada number hai (kai barabar hon to unmein sabse chhota column).

**`wire_layer(words, longest)` likho.** `WQ, WK, WV, WO` return karo: float arrays jinke shapes `(D, d)`, `(D, d)`, `(D, e)` aur `(e, words)` hain. `d` aur `e` tum chunte ho, dono 1 se `D` tak. Har entry `-1000000` aur `1000000` ke beech honi chahiye. Yahi chaar matrices 1 se `longest` words wale **har** text mein sahi guess karein; texts tumhe nahi dikhte.
