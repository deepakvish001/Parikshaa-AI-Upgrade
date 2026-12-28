Ek model bahut lamba text chhote segments mein padhta hai. Seedha attention sirf abhi wala segment dekhta hai; jo bhi purana hai use fixed size ki memory mein aana hoga. Neeche is problem ke liye likha gaya section padhkar use banao.

### Setup

$H$ heads hain jo akele kaam karte hain, har ek ki apni memory hai. Head $h$ ke paas `(n, d)` shape ke queries $Q$ aur keys $K$ hain aur `(n, m)` shape ki values $V$, har token ki ek row. Tokens ko kram se $L$ tokens ke segments mein kaata jaata hai; aakhri chhota ho sakta hai. Neeche $Q$, $K$ aur $V$ mein sirf abhi wale segment $s = 1, 2, \ldots$ ki rows hain.

Memory `(d, m)` shape ki matrix $M$ aur $d$ lambai ka vector $z$ hai, dono shuru mein poore 0: $M_0 = 0$, $z_0 = 0$. Feature map har entry par alag chalta hai:

$$\sigma(x) = \text{ELU}(x) + 1$$

yaani $x > 0$ par $x + 1$ aur $x \le 0$ par $e^x$, hamesha positive.

### Method

**Local part.** Segment ke andar aam scaled attention. Token khud ko aur usi segment mein apne se pehle wale tokens ko dekhta hai, aur kuch nahi. $S = Q K^\top / \sqrt d$ ke saath, aur softmax sirf dikhne wale tokens par lekar,

$$A_{\text{local}} = \text{softmax}(S) \cdot V$$

**Reading.** Segment us memory se poochta hai jo uske **pehle** wale segments chhod gaye. Ek token ki row $q$ ke liye,

$$\text{recall}(q) = \frac{\sigma(q) \cdot M_{s-1}}{\sigma(q) \cdot z_{s-1}}$$

Upar $m$ numbers ki row hai, neeche ek number. Pehle segment mein memory khaali hai, aur recall poora 0 maana jaata hai.

**Mixing.** Har head ka ek seekha hua number $\beta$ hai. $g = 1 / (1 + e^{-\beta})$ ke saath,

$$A = g \cdot A_{\text{memory}} + (1 - g) \cdot A_{\text{local}}$$

jahan $A_{\text{memory}}$ ki rows queries ke recall hain. Gate pehle segment mein bhi lagta hai, jahan memory wala hissa 0 hai.

**Writing.** Padhne ke baad segment store hota hai. Memory pehle dekhti hai ki segment ki apni **keys** par wo abhi kya jawab degi, aur sirf farq store karti hai:

$$M_s = M_{s-1} + \sigma(K)^\top \cdot (V - \text{recall}(K)), \qquad z_s = z_{s-1} + \sum_{t} \sigma(K_t)$$

Yahan bhi recall $M_{s-1}$ aur $z_{s-1}$ se hai, khaali memory par 0, aur sum segment ke tokens par chalta hai. $z$ poore sum se badhta hai, chahe kuch bhi pehle se pata ho.

### Kya report hota hai

Har head ke liye har write ka size, yaani $M_s - M_{s-1}$ ke squares ke sum ka root; aakhri $z$; aur saare tokens ka $A$.

**Teen functions likho.** `recall(x, M, z)` ko `(r, d)` shape ki rows `x` milti hain aur wo `(r, m)` shape return karta hai. `local(Q, K, V)` ek segment ka local hissa return karta hai. `infini(Q, K, V, beta, L)` ko `(H, n, d)`, `(H, n, d)`, `(H, n, m)` aur `(H,)` shapes ke arrays milte hain; wo write sizes `(H, number of segments)` shape mein, aakhri $z$ `(H, d)` shape mein, aur $A$ `(H, n, m)` shape mein return karta hai. Inputs ko mat badalna.
