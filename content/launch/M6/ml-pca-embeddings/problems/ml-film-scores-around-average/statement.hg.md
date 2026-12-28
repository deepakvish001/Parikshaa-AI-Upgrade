College ka film club har member se kehta hai ki wahi films ko 0 se 100 tak score do. Kuch films sabko pasand aati hain, isliye unke score sabke liye oonche hote hain. Club ko sirf ye dekhna hai ki har member film ke **average se kitna alag** hai, aur kaunsi films ke score saath mein badhte aur ghatte hain.

`scores` mein har member ki ek row aur har film ka ek column hai. Yahan $n$ members ki ginti hai, $x_{ia}$ film $a$ ke liye member $i$ ka score hai, aur $m_a$ column $a$ ka average hai. Centred score ye hai:

$$c_{ia} = x_{ia} - m_a$$

Spread table mein har film ki ek row aur ek column hai. Films $a$ aur $b$ ke liye usme ye hota hai:

$$S_{ab} = \frac{1}{n - 1} \sum_{i=1}^{n} c_{ia} \, c_{ib}$$

**`around_average(scores)` likho.** `scores` whole numbers ka 2-D array hai (dtype `int64`), shape $(n, d)$. Teen arrays return karo: averages, shape $(d,)$; centred scores, shape $(n, d)$; aur spread table, shape $(d, d)$. Ek hi member ho to kuch badal nahi sakta: zeros wali spread table return karo. `scores` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
