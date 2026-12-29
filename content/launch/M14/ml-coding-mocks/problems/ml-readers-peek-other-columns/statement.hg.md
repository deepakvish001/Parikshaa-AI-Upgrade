`many_readers(x, wq, wk, wv, wo, heads)` theek karo, multi-head attention. Ye kabhi crash nahi hota aur ek head par sahi hai, par do ya zyada par galat: `wo` identity rakhkar sirf head 1 ke columns badlo to head 0 ka output bhi badal gaya. Ek se zyada galti ho sakti hai; `softmax` sahi hai.

**Ise kya karna chahiye.** `x` `(n, d)`, matrices `(d, d)`, `heads` `d` ko divide karta hai.

$$Q = X W_q, \quad K = X W_k, \quad V = X W_v$$

Har head ke $s = d / \text{heads}$ columns hain: head 0 ke $Q$, $K$, $V$ ke columns 0 se $s-1$, head 1 ke agle $s$, aur aage. Head sirf apne $Q_h$, $K_h$, $V_h$ use karta hai:

$$O_h = \text{softmax}\left(\frac{Q_h K_h^{\top}}{\sqrt{s}}\right) V_h$$

softmax har row ko positive shares banata hai jinka jod 1; har word har word ko dekh sakta hai. $O_0, O_1, \ldots$ ko order mein saath rakhkar `(n, d)` table $O$ banao. Jawab $O W_o$ hai.

**`(n, d)` jawab return karo.** Inputs ko mat badalna.
