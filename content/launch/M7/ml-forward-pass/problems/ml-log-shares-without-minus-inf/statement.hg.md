Jo network `c` classes mein se ek chunta hai, wo `(n, c)` shape ki scores table `Z` deta hai, har example ki ek row. Training ko har class ka **log share** chahiye: uske softmax share ka natural log.

$$L_{ik} = \log \frac{\exp(Z_{ik})}{\sum_{j} \exp(Z_{ij})}$$

Yahan $Z_{ik}$ row $i$ mein class $k$ ka score hai, aur $j$ us row ki saari classes par chalta hai.

Score 10000 jitna bada ya -10000 jitna chhota ho sakta hai. Jo class kisi row mein **allowed nahi** hai, uska score `-inf` hota hai. Use koi share nahi milta, aur uska log share `-inf` hai. Baaki har log share ek aam finite number hai, aur use waisa hi print hona chahiye.

`(n,)` shape ka array `y` har row ki sahi class rakhta hai, ginti 0 se. Sahi class hamesha allowed hoti hai. **Mean loss** hai

$$\text{loss} = -\frac{1}{n} \sum_{i} L_{i, y_i}$$

jahan $y_i$ row $i$ ki sahi class hai.

**`log_shares(Z, y)` likho.** `(n, c)` shape ki table $L$ aur mean loss return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
