Tagged messages ke batch ka CRF loss aur do score tables ke liye uske gradients nikaalo. Ek loss **tags ki poori line** ka hota hai.

$L$ asli shabdon aur tags $y_1, \dots, y_L$ wali row ka score hai

$$S(y) = \sum_{t=1}^{L} \text{emit}_{t, y_t} + \sum_{t=2}^{L} \text{trans}_{y_{t-1}, y_t}$$

Start ya stop scores nahi hain. $Z$ us row ki saari $K^L$ taggings $y'$ par $e^{S(y')}$ ka sum ho, to sahi tags $y$ ke liye row ka cost $\log Z - S(y)$ hai (natural log). Batch ka loss hai

$$\text{loss} = \frac{\text{sum of the costs of all rows}}{\text{number of real words in the batch}}$$

**`loss_and_push(emit, trans, tags, lengths)` likho.** `emit` ki shape `(B, T, K)` hai, `trans` ki `(K, K)` (row: pehle wala tag, column: agla tag), `tags` ki `(B, T)` aur `lengths` ki `(B,)`. Row `b` me sirf pehli `lengths[b]` jagahen asli hain. Unke baad `tags` me `-1` hai aur `emit` me kachra hai jisse kuch nahi badalna chahiye.

**Return karo** loss, `emit` ke liye loss ka gradient, shape `(B, T, K)`, padding par 0, aur `trans` ke liye gradient, shape `(K, K)`. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
