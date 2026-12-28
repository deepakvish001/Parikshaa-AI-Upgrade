Purane tokens ki keys aur values memory bhar deti hain. Jagah bachane ke liye har row ko sirf `b` bits prati number mein store karte hain. Isse jawab kitna khisakta hai?

**Ek row ko store karna.** $lo$ aur $hi$ **usi row** ke sabse chhote aur sabse bade number hain. $b$ bits se $2^b$ levels bante hain, $lo$ se $hi$ tak, isliye step hai

$$step = \frac{hi - lo}{2^b - 1}$$

Har number $x$ ko poora code $c = \lfloor (x - lo) / step + 0.5 \rfloor$ milta hai, aur wo $lo + c \cdot step$ ke roop mein wapas padha jaata hai. Agar row ke saare numbers barabar hain, to step 0 hai, har code 0 hai aur row bina badle wapas milti hai.

**Attention.** Token $i$ ke paas ek query $q_i$, ek key $k_i$ (lambai $d$) aur ek value $v_i$ (lambai $m$) hai. Jab wo aata hai, uski key row aur value row upar ki tarah store hoti hain, dono apne apne $lo$ aur step ke saath. Query kabhi store nahi hoti aur exact rehti hai. Token $i$ ka output tokens $j \le i$ ki wapas padhi rows se banta hai, **apni row samet**:

$$o_i = \sum_{j \le i} a_j v_j, \quad a_j = \frac{\exp(q_i \cdot k_j / \sqrt{d})}{\sum_{l \le i} \exp(q_i \cdot k_l / \sqrt{d})}$$

**`few_bit_cache(Q, K, V, b)` likho.** `Q` aur `K` ka shape `(n, d)` hai, `V` ka `(n, m)`. Do cheezein return karo: outputs, shape `(n, m)`, aur in outputs ke kisi number aur exact `K` aur `V` se nikle usi number ke beech ka **sabse bada absolute farq**. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
