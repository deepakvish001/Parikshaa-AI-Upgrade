Ek purane newspaper archive ki safai ho rahi hai. Kharab scan ek chhote language model ko **ajeeb** lagte hain, aur ek hi line baar baar wale pages bahut **seedhe** lagte hain. Sirf beech wale rakhe jaate hain.

Words `0` se `V - 1` tak ke poore numbers hain. Model **trusted** pages se seekhta hai. Maan lo $N$ saare trusted pages ke words ki ginti hai, $c(b)$ word $b$ kitni baar aaya, $c(a,b)$ kitni baar $b$ **ek hi page ke andar** $a$ ke theek baad aaya, aur $f(a) = \sum_b c(a,b)$. Tab

$$P_1(b) = \frac{c(b) + 1}{N + V}$$

$$P(b \mid a) = \frac{c(a,b) + \alpha \cdot P_1(b)}{f(a) + \alpha}$$

Page $w_1, \dots, w_L$ mein pehle word ka chance $p_1 = P_1(w_1)$ hai aur baad ke har word ka $p_i = P(w_i \mid w_{i-1})$. Page ki **perplexity**, natural logarithm ke saath, ye hai

$$\text{ppl} = \exp\left(-\frac{1}{L} \sum_{i=1}^{L} \log p_i\right)$$

Ab jaanchne wale `M` pages ki perplexity ko sort karo, sabse chhoti pehle, aur jagahon ko 0 se gino. Neeche ki line jagah $\lfloor low \cdot (M-1) / 100 \rfloor$ ki value hai, upar ki line jagah $\lceil high \cdot (M-1) / 100 \rceil$ ki value. Page tab rakha jaata hai jab uski perplexity dono lines ke beech ho, **dono lines shaamil**. Jo perplexity line se $10^9$ mein ek hisse se bhi kam door ho, wo uske barabar maani jaati hai.

**`keep_middle(trusted, pages, V, alpha, low, high)` likho.** `trusted` aur `pages` 1-D integer arrays ki lists hain. Perplexities ka array `pages` ke kram mein return karo, aur rakhe gaye pages ke number, 0 se gine hue, badhte kram mein.
