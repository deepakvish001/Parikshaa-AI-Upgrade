Har alarm rule ka precision, recall aur F1 lautao.

Ek rule ke liye gino **rings** (jin payments par baja), **frauds** (asli fraud) aur **caught** (baja aur fraud tha):

$$\text{precision} = \frac{\text{caught}}{\text{rings}} \qquad \text{recall} = \frac{\text{caught}}{\text{frauds}}$$

$$F_1 = \frac{2 \cdot \text{precision} \cdot \text{recall}}{\text{precision} + \text{recall}}$$

Jis score ka neeche wala number 0 ho wo **0**: kabhi na bajne wale rule ka precision, bina fraud ke recall, aur jab precision aur recall dono 0 hon tab $F_1$.

**`alarm_report(alarms, truth)` likho.** `alarms` 0/1 table hai, **har rule ki row**, **har payment ka column** (1: baja). `truth` 1-D 0/1 array (1: fraud).

**Float table return karo, har rule ki row, 3 columns: precision, recall, $F_1$.** Inputs ko mat badalna. Aas paas ka program cases padhta hai aur scores print karta hai.
