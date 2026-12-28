Ek carpenter laser beams se aari ke cut seedhe karta hai. Beam `m` numbers ka arrow hai, aur bench sirf pehle number ki taraf chalti hai. Ek flat mirror, sahi tarah pakda ho, to pehli beam ko theek bench ke saath phenkta hai. Baaki saari beams bhi usi mirror par padti hain.

Mirror ek arrow $v$ se tay hota hai jo uske face se seedha bahar nikalta hai. Wo arrow $w$ ko yahan bhejta hai:

$$w' = w - 2 \cdot \frac{v \cdot w}{v \cdot v} \, v$$

jahan $v \cdot w$ dot product hai. Mirror kabhi length nahi badalta.

Beams ek table ke **columns** hain, jisme `m` rows aur `n` columns hain. Mirror ke baad pehla column $(\alpha, 0, \dots, 0)$ hona chahiye. Do numbers $\alpha$ ki length sahi hai. Ye wala lo:

- $\alpha$ ka sign pehle column ke pehle number se **ulta** ho
- wo pehla number 0 ho, to $\alpha$ **negative** ho

**`mirror_table(table)` likho.** `table` ek `(m, n)` float array hai. Pehle column ka mirror dhoondho aur nayi `(m, n)` table return karo jisme **har** column mirror ho chuka ho. Pehla column poora zero ho, to mirror ki zaroorat nahi: wahi numbers return karo. Input ko mat badalna; program ye check karta hai aur badla ho to `the inputs were changed` print karta hai.

`m = 20000` ho to `m` by `m` numbers ki table memory mein nahi aati.
