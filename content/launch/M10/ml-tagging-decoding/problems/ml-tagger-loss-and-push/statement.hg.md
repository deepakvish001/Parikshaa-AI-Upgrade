Log radio station ko chhote messages mein gaane ki farmaish bhejte hain, aur ek tagger har shabd ko singer, film ya other mark karta hai. Ise train karne ke liye **tags ki poori line** ka ek loss chahiye, aur har score ko milne wala dhakka.

Jis row mein $L$ asli shabd aur tags $y_1, \dots, y_L$ hain, uska score hai

$$S(y) = \sum_{t=1}^{L} \text{emit}_{t, y_t} + \sum_{t=2}^{L} \text{trans}_{y_{t-1}, y_t}$$

Start ya stop scores nahi hain. $Z$ us row ki saari $K^L$ taggings $y'$ ke $e^{S(y')}$ ka jod hai, aur row ki cost apne sahi tags $y$ ke liye $\log Z - S(y)$ hai (natural log). Batch ka loss hai

$$\text{loss} = \frac{\text{sum of the costs of all rows}}{\text{number of real words in the batch}}$$

yaani saari rows ki cost ka jod, batch ke asli shabdon ki ginti se bhaag.

**`loss_and_push(emit, trans, tags, lengths)` likho.** `emit` ka shape `(B, T, K)` hai, `trans` ka `(K, K)` (row: pehle wala tag, column: agla tag), `tags` ka `(B, T)` aur `lengths` ka `(B,)`. Row `b` mein sirf pehli `lengths[b]` jagah asli hain. Unke baad `tags` mein `-1` hai aur `emit` mein kachra, jisse kuch nahi badalna chahiye.

Loss return karo, `emit` ke liye loss ka gradient, shape `(B, T, K)` aur padding par 0, aur `trans` ke liye gradient, shape `(K, K)`. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
