Ek bijli office `d` ilaakon ki demand din mein kai baar naapta hai. Ek naap matlab ek row, jisme `d` numbers hain. Har raat wo poochta hai: ab tak ke saare dinon ki demand kis direction mein sabse zyada badalti hai? Din ki rows usi raat delete ho jaati hain, isliye purani rows dobara kabhi nahi padhi ja sakti.

Ek raat se doosri raat tak sirf teen cheezein jaati hain:

- `n`: ab tak kitni rows dekhi gayi;
- `mean`: un rows par har ilaake ka mean, shape `(d,)`;
- `S`: un rows ke **centred sums** ki table, shape `(d, d)`:

$$S_{ij} = \sum_{r=1}^{n} (x_{ri} - \text{mean}_i)(x_{rj} - \text{mean}_j)$$

Yahan $x_{ri}$ row $r$ mein ilaake $i$ ki demand hai. Pehle din se pehle `n` 0 hai, aur `mean` aur `S` mein sirf zeros hain.

**`add_day(n, mean, S, day)` likho.** `day` ka shape `(b, d)` hai aur usme sirf nayi rows hain. Paanch cheezein return karo: naya `n`, `mean` aur `S`, theek waise jaise ab tak ki saari rows ek saath li gayi hon, aur phir

- `share`: naye `S` ka sabse bada eigenvalue, uske diagonal ke sum se divide kiya hua;
- `direction`: us eigenvalue ka eigenvector, length 1. Do possible signs mein se ye lo: sabse badi absolute value wali entry dekho (`0.000000001` ke andar tie ho to pehli aisi entry) aur use positive banao.

Agar naye `S` ke diagonal ka sum `0.0000001` se kam ho, to saari rows barabar hain: `share` 0 aur zeros wali `direction` return karo.

Kisi din 0 rows bhi ho sakti hain; tab `n`, `mean` aur `S` waise hi rehte hain. Pehle din kam se kam ek row hamesha hoti hai. Inputs ko mat badalna.
