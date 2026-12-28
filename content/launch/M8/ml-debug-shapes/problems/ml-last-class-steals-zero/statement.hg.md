Ek model cricket clip dekh kar har tarah ke shot ko **score** deta hai; bada score matlab wo zyada sure hai. Shot `c` tarah ke hain. File ke labels `0` se `c - 1` tak ke poore numbers hain: `0` drive hai, `1` pull, aur aage aise hi. Scores ka column `j` label `j` ka hai.

Clip $i$ ke scores $z_{i0}, z_{i1}, \ldots$ hain aur asli label $y_i$ hai. Uska loss natural logarithm wali cross entropy hai:

$$\ell_i = \log\left(\sum_{j} \exp(z_{ij})\right) - z_{i y_i}$$

Clip **hit** hai jab sabse bade score wala column hi uska asli label ho. Agar kai scores sabse bade ho kar barabar hain, to unmein sabse chhota column model ka jawab hai.

Report mein do baatein ajeeb hain. Jo model har shot sahi pehchaanta hai aur bahut sure hai, use bhi har clip par bada loss milta hai aur ek bhi hit nahi. Aur jab drive (label `0`) ko **aakhri** column mein bahut bada score diya jaata hai, to report use chhota sa loss kehti hai.

Program bina error ke chalta hai. **Galti dhoondo aur `shot_losses(scores, labels)` ko theek karo.** `scores` ki shape `(n, c)` hai aur `labels` integer array hai, shape `(n,)`. `n` losses aur hits ki ginti return karo. Inputs ko mat badalna. Function ke aas paas ka padhna aur print karna sahi hai.
