Do trains ke roz ke delays se late hone ke chances aur independence se unki doori lautao.

Train **late** hai jab wo `limit` minute se **zyada** late ho; theek `limit` on time. $A$ "pehli train late" aur $B$ "doosri train late" hai. Chance `n` dino ka wo share hai jinme aisa hua.

Independent events me $P(A \text{ and } B) = P(A) \cdot P(B)$. Gap:

$$\text{gap} = P(A \text{ and } B) - P(A) \cdot P(B)$$

0 se upar ho to dono saath late hone ka rujhaan; 0 se neeche ho to ek late ho to doosri on time hone ka rujhaan.

**`late_together(first, second, limit)` likho.** `first`, `second` minutes ke same lambai ke 1-D integer arrays; jagah `i` wahi din.

**Chaar numbers return karo: $P(A)$, $P(B)$, $P(A \text{ and } B)$ aur gap, sign ke saath.** Aas paas ka program cases padhta hai aur results print karta hai.
