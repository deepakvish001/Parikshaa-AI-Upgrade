Ek hostel mess `n` items khareedta hai. Item $i$ ke use $a_i$ kilo chahiye, aur uska rate $c_i$ rupaye kilo hai. Mahine ka budget $B$ **poora ka poora** kharch hona chahiye, aur wo aksar wish list ke kharch ke barabar nahi hota. Agar mess $x_i$ kilo khareede, to students ki shikayat hai

$$M(x) = \sum_i w_i (x_i - a_i)^2$$

Weight $w_i$ un items ke liye bada hai jo unhe zyada pasand hain. Zyada khareedna utna hi bura hai jitna kam khareedna. Un sab $x$ mein se jinke liye $\sum_i c_i x_i = B$ hai, wo dhoondho jiski shikayat **sabse kam** ho. $x_i$ wish se zyada ho sakta hai, aur 0 se kam bhi: tab mess usi rate par stock dukaan ko wapas deta hai.

Budget $B$ ke liye is sabse kam shikayat ko $V(B)$ kaho. **Price** uska slope hai,

$$\text{price} = \frac{dV}{dB}$$

Ye batata hai ki budget ke har extra rupaye par sabse kam shikayat kitni tezi se badalti hai. Jab zyada paisa madad karega tab ye 0 se kam hota hai.

**`split_budget(a, c, w, B)` likho.** `a`, `c` aur `w` float arrays hain, length `n`, aur `B` ek float hai. Teen cheezein return karo: sabse achha `x`, length `n` ka array, price, aur sabse kam shikayat $V(B)$.

25000 items ho sakte hain, isliye item-ke-saamne-item wali table memory mein nahi aayegi. Pehle kaagaz par kaam karo: jawab ka ek chhota formula hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
