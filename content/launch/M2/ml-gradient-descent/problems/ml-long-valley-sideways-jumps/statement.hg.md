Jo ghaati chaudai mein khadi aur lambai mein lagbhag sapaat ho, wo gradient descent ke liye mushkil hai: chalne wala ek taraf se doosri taraf koodta rehta hai aur aage bahut kam badhta hai. Aisi sabse simple ghaati mein har axis ki apni curvature hoti hai:

$$f(w) = \frac{1}{2} \sum_{i} a_i (w_i - b_i)^2$$

Yahan $a_i > 0$ axis $i$ ki curvature hai aur $b_i$ wo jagah hai jahan us axis par tala hai. Step size $s$ ka ek step hai $w \leftarrow w - s \nabla f(w)$.

**`valley_report(a, b, w0, c, s, k)` likho.** `a`, `b`, `w0` aur `c` barabar length ke 1-D float arrays hain, `s` float hai aur `k` integer. Chaar numbers return karo:

1. `jumps`: `w0` se `s` size ke `k` steps chalo. Kisi axis par step tab jump hai jab $w_i - b_i$ step se pehle 0 se upar ho aur baad mein 0 se neeche, ya iska ulta. Saare axes ke jumps ek saath gino. Hisaab exact maano: raaste mein kuch bhi round hokar 0 nahi banta aur overflow nahi hota.
2. `best_step`: step size $s$ ke saath ek step doori $|w_i - b_i|$ ko kisi factor se guna karta hai. Saare axes mein se sabse bada factor lo. `best_step` wo step size hai jo is sabse bade factor ko jitna ho sake utna chhota kare.
3. `best_factor`: wahi sabse chhota ho sakne wala sabse bada factor.
4. `scaled_factor`: ab axis $i$ ko nayi unit mein naapo, $w_i = c_i u_i$, aur gradient descent $w_i$ ki jagah $u_i$ numbers par chalao. Is naye problem ka `best_factor` do.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
