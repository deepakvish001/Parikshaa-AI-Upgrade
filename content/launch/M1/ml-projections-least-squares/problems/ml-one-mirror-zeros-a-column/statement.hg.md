Table ke har column ko us ek mirror se reflect karo jo pehle column ko $(\alpha, 0, \dots, 0)$ bana de.

Mirror uske face se seedha bahar nikalte arrow $v$ se diya jaata hai. Wo arrow $w$ ko yahan bhejta hai:

$$w' = w - 2 \cdot \frac{v \cdot w}{v \cdot v} \, v$$

jahan $v \cdot w$ dot product hai. Mirror lambai kabhi nahi badalta.

Sahi lambai wale do $\alpha$ hain. Wo lo jo:

- pehle column ke pehle number se **ulte** sign ka ho;
- wo pehla number 0 ho to **negative** ho.

**`mirror_table(table)` likho.** `table` `(m, n)` float array hai.

**Har column mirror karke nayi `(m, n)` table return karo.** Pehla column poora zero ho to mirror nahi chahiye: wahi numbers lautao. Input ko mat badalna; badla to program `the inputs were changed` print karta hai.

`m = 20000` par `m` by `m` table memory me nahi aati.
