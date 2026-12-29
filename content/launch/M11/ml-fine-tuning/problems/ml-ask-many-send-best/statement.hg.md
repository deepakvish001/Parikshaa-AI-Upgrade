Exact nikaalo ki **best-of-n** sampling kya bhejti hai: model se `n` baar poocha jaata hai aur sabse zyada reward wala jawab bheja jaata hai. Kai draw hue jawabon ka sabse bada reward barabar ho, to jo **pehle draw hua** wo bheja jaata hai.

`m` mumkin jawab hain. Har baar jawab $i$ usi chance se aata hai, pehle kuch bhi aaya ho:

$$p_i = \frac{w_i}{\sum_j w_j}$$

Yahan $w_i$, `weights[i]` hai, whole number jo 0 bhi ho sakta hai. Alag jawabon ke rewards barabar ho sakte hain.

$q_i$ wo chance hai ki jawab $i$ bheja jaaye. **`best_of(rewards, weights, n, mark)` likho** aur is order me chaar cheezein return karo:

1. saari chances $q_i$, `m` numbers ka array;
2. bheje jawab ka mean reward, $\sum_i q_i \cdot \text{rewards}_i$;
3. bheje jawab model ki apni aadat se kitna door gaye, natural log ke saath:

$$\text{KL} = \sum_{i:\ q_i > 0} q_i \log \frac{q_i}{p_i}$$

4. draws ki sabse chhoti ginti (1 ya zyada) jiske liye mean reward `mark` se **kam nahi**, ya `0` agar kisi ginti par na pahunche. Ye `n` par nirbhar nahi.

Ye sab exact values hain: pehle kaagaz par nikaalo, random draws ki zarurat nahi. Inputs ko mat badalna.
