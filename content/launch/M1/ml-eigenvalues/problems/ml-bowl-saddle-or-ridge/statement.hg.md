Ek carpenter `n` joints wala frame banata hai. Ek chhota dhakka joint $i$ ko $x_i$ hilata hai; ye negative bhi ho sakta hai. Dhakke $x$ ko jitna work chahiye, wo hai

$$\text{work}(x) = \sum_{i=0}^{n-1} \sum_{j=0}^{n-1} x_i \cdot M_{ij} \cdot x_j$$

jahan `M` ek `n × n` table hai. Negative work ka matlab hai ki frame khud hi jhuk jaata hai. Table uski notebook se aati hai, aur $M_{ij}$ aur $M_{ji}$ **hamesha barabar nahi** hote.

Length 1 ke saare dhakke dekho. Unme sabse zyada work ko `high` kaho aur sabse kam ko `low`. Yahi frame ki shape tay karte hain:

- `bowl`: `low` positive hai, har dhakke ko work chahiye;
- `valley`: `low` 0 hai aur `high` positive;
- `flat`: dono 0 hain;
- `ridge`: `high` 0 hai aur `low` negative;
- `peak`: `high` negative hai;
- `saddle`: `low` negative hai aur `high` positive.

**`shape_of(M)` likho.** `M` ek `n × n` float array hai. In chhe words mein se ek return karo.

Computer ko exact 0 kam hi milta hai. `low` ya `high` ka size `0.000001` tak ho to use 0 maano. Har test mein in dono mein se har ek ya to exactly 0 hai ya size mein kam se kam `0.001`.

Function ke aas paas ka program cases padhta hai aur words print karta hai.
