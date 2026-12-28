Ek purane taar wale baaje mein `n` taar aur `n` khoontiyan hain, ginti 0 se. Khoonti ghumane se uska apna taar hilta hai, aur wo apne se **pehle** ke kuch taar bhi kheenchti hai. Apne baad wale taar ko wo kabhi nahi hilati.

Table `U` mein `n` rows aur `n` columns hain. $j \ge i$ ke liye number $U_{ij}$ batata hai ki khoonti $j$ ka ek poora chakkar taar $i$ ko kitna hilata hai. Diagonal ke **neeche** ke numbers ($j < i$) purane pencil notes hain. Unka koi matlab nahi, unhe chhod do.

Bajane wale ke paas `k` dhunein hain. Table `B` ka column $c$ batata hai ki dhun $c$ ke liye har taar ko kitna hilna hai. Agar $X_{jc}$ dhun $c$ ke liye khoonti $j$ ka ghumaav hai, to har taar $i$ ke liye

$$\sum_{j=i}^{n-1} U_{ij} \cdot X_{jc} = B_{ic}$$

**`peg_turns(U, B)` likho.** `U` ek `n × n` float array hai aur `B` ek `n × k` float array. `n × k` array `X` return karo. Ghumaav negative ya fraction bhi ho sakta hai. Har dhun usi bina chhue baaje se shuru hoti hai. NumPy ke taiyaar calls ki ijaazat hai, par unhe pencil notes ka kuch pata nahi. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
