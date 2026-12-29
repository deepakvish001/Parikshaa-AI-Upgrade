Perplexity se sirf beech wale pages rakho: toote scans chhote language model ko bahut **ajeeb** lagte hain, aur ek dohrai line wale pages bahut **seedhe**.

Words `0` se `V - 1` tak ke whole numbers hain. Model **trusted** pages se seekhta hai. $N$ saare trusted pages ke words ki ginti, $c(b)$ word $b$ ki ginti, $c(a,b)$ **ek page ke andar** $a$ ke theek baad $b$ aane ki ginti, aur $f(a) = \sum_b c(a,b)$ ho. Tab

$$P_1(b) = \frac{c(b) + 1}{N + V}$$

$$P(b \mid a) = \frac{c(a,b) + \alpha \cdot P_1(b)}{f(a) + \alpha}$$

Page $w_1, \dots, w_L$ me pehle word ki chance $p_1 = P_1(w_1)$ aur har baad wale ki $p_i = P(w_i \mid w_{i-1})$ hai. Page ki **perplexity**, natural logarithm ke saath, hai

$$\text{ppl} = \exp\left(-\frac{1}{L} \sum_{i=1}^{L} \log p_i\right)$$

Parkhe jaane wale `M` pages ki perplexities ko chhote se sort karo aur jagahen 0 se number karo. Neeche ki line jagah $\lfloor low \cdot (M-1) / 100 \rfloor$ ki value hai, upar ki line jagah $\lceil high \cdot (M-1) / 100 \rceil$ ki. Page tab rakha jaata hai jab uski perplexity dono lines ke beech ho, **dono shamil**. Line se $10^9$ me ek hisse se bhi paas wali perplexity uske barabar maani jaati hai.

**`keep_middle(trusted, pages, V, alpha, low, high)` likho.** `trusted` aur `pages` 1-D integer arrays ki lists hain. **Return karo** `pages` ke order me perplexities ka array, aur rakhe pages ke numbers, 0 se, badhte order me.
