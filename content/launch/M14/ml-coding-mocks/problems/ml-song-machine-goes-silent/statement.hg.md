`pick_word(scores, p, u)` theek karo, jo sabse mumkin words mein se ek word chunta hai. Kabhi ye `-1` yaani koi word nahi deta, aksar jab model ek word par bahut pakka ho. Ek se zyada galti ho sakti hai; `chances` sahi hai.

**Ise kya karna chahiye.** `scores` $z_0, \ldots, z_{n-1}$ se

$$q_i = \frac{\exp(z_i)}{\sum_j \exp(z_j)}$$

1. Words ko girte score ke order mein rakho; tie: chhota index pehle.
2. Aage se words lo jab tak unke chances ka jod `p` tak **pahunch** jaaye (kam se kam $p - 10^{-9}$). Pahunchane wala word bhi liya jaata hai, yaani kam se kam ek word zaroor.
3. Liye chances ko unke jod se divide karo.
4. Ye naye chances aage se jodo. Jawab pehla word hai jahan running sum $u + 10^{-9}$ se **zyada** ho, jahan `u` 0 se 0.9999 tak hai.

**Chune word ka index (0 se) aur uska naya chance return karo.** Jawab kabhi `-1` nahi hota. Inputs ko mat badalna.
