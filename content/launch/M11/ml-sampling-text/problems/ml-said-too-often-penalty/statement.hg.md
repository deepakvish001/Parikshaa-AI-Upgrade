**`calm_scores(scores, said, push, often, once)` theek karo.** Ise pehle bole gaye har word ka score ghatana chahiye, taaki text generator kam dohraye. Ye bina error ke chalta hai, par kuch words bole jaane ke baad *zyada* aane lagte hain, aur bahut baar bole word ka score rules me fit hi nahi hota. Chhote games me jahan har word ek baar bola jaaye aur saare scores positive hon, kuch galat nahi dikhta.

Score $s$ wala word $w$ ab tak $c$ baar bola gaya, $c \ge 1$.

**Step 1.** Word factor `push` (kam se kam 1) se kam mumkin banna chahiye. Ye **ek baar** lagta hai, word kitni bhi baar bola gaya ho:

$$s' = \frac{s}{\text{push}} \text{ if } s > 0, \qquad s' = s \cdot \text{push} \text{ if } s \le 0$$

**Step 2.** Word har baar bole jaane ke liye `often` deta hai, aur `once` sirf ek baar:

$$s'' = s' - \text{often} \cdot c - \text{once}$$

Kabhi na bola gaya word apna score rakhta hai.

`scores` 1-D float array hai, `said` 1-D integer array jisme ab tak bole words ke numbers order me hain; khaali bhi ho sakta hai. Naye scores naye array me return karo. `scores` ko mat badalna. Program lambe games ke liye bhi tez hona chahiye.
