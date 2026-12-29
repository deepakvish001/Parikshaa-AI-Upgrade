Us function mein **bug dhoondho** jo cross-entropy losses nikaalta hai aur sahi predictions ginta hai.

Model `c` classes mein har ek ko **score** deta hai. Labels `0` se `c - 1` tak whole numbers hain. Scores ka column `j` label `j` ka hai. Scores $z_{i0}, z_{i1}, \ldots$ aur asli label $y_i$ wali row $i$ ka loss natural logarithm se hai:

$$\ell_i = \log\left(\sum_{j} \exp(z_{ij})\right) - z_{i y_i}$$

Row **hit** hai jab sabse bade score wala column uska asli label ho. Kai columns ki sabse badi value same ho to sabse chhota column model ka jawab hai.

Jo model bahut pakka aur hamesha sahi hai, use phir bhi bada loss aur zero hits milte hain. Aur label `0` ko aakhri column mein bahut bada score mile to report use chhota loss bolti hai.

**Dhoondho kya galat hai aur `shot_losses(scores, labels)` theek karo.** `scores` ka shape `(n, c)` hai aur `labels` `(n,)` shape ka integer array. `n` losses aur hits ki ginti return karo. Inputs ko mat badalna. Function ke aas paas ka reading aur printing sahi hai.
