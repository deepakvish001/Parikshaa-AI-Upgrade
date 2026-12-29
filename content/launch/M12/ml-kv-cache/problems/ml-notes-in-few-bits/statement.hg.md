Keys aur values ko har number ke sirf `b` bits me rakho, aur naapo ki attention outputs kitne hatte hain.

**Row store karna.** $lo$ aur $hi$ **us row** ke sabse chhote aur bade number hon. $b$ bits me $lo$ se $hi$ tak $2^b$ levels hain, to step hai

$$step = \frac{hi - lo}{2^b - 1}$$

Har number $x$ ko whole-number code $c = \lfloor (x - lo) / step + 0.5 \rfloor$ milta hai, aur wo $lo + c \cdot step$ padha jaata hai. Row ke saare numbers barabar hon to step 0, har code 0 aur row bina badle padhi jaati hai.

**Attention.** Token $i$ ki query $q_i$, key $k_i$ (length $d$) aur value $v_i$ (length $m$) hai. Aate hi uski key row aur value row upar wale tareeke se store hoti hain, har ek apne $lo$ aur step ke saath. Query kabhi store nahi hoti aur exact rehti hai. Token $i$ ka output tokens $j \le i$ ki padhi rows se banta hai, **apni samet**:

$$o_i = \sum_{j \le i} a_j v_j, \quad a_j = \frac{\exp(q_i \cdot k_j / \sqrt{d})}{\sum_{l \le i} \exp(q_i \cdot k_l / \sqrt{d})}$$

**`few_bit_cache(Q, K, V, b)` likho.** `Q` aur `K` ki shape `(n, d)`, `V` ki `(n, m)` hai. Do cheezein return karo: outputs, shape `(n, m)`, aur in outputs aur exact `K`, `V` se nikle usi number ke beech **sabse bada absolute farak**. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
