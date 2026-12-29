Sabse chhoti average length wale prefix-free code word lengths nikaalo, aur entropy aur rounded lengths se compare karo.

Sirf do signals (dot, dash), letters ke beech pause nahi. Isliye har letter ka apna word chahiye aur koi word doosre ki shuruaat na ho. Har word me kam se kam ek signal, ek hi letter ho tab bhi.

Letter $i$ $N$ me $c_i$ baar aaya, share $p_i = c_i / N$. Word length $l_i$ ho to:

$$\text{average} = \sum_i p_i \cdot l_i$$

**`shortest_words(counts)` likho.** `counts` 1-D integer array hai.

**Chaar cheezein return karo:**

- `lengths`: har letter ki word length, input order me, **sabse chhoti mumkin average** wale code ke liye (koi bhi);
- `average`: wo average;
- `floor`: $\sum_i p_i \cdot \log_2 \frac{1}{p_i}$, jise koi code nahi hara sakta;
- `rounded`: average agar letter $i$ ko $\log_2 \frac{1}{p_i}$ **upar** round karke, kam se kam 1, mile.

Aas paas ka program cases padhta hai aur results print karta hai.
