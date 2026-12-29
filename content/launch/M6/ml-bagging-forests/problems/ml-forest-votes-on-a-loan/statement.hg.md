Kai trees ke class chances ko do tareekon se jodo: votes se aur mean se.

Har loan ke liye har tree har class ka ek chance deta hai, jinka jod 1 hai (jaise 0.7, 0.2, 0.1).

- **Votes se.** Har tree apne sabse bade chance wali class ko vote deta hai. Sabse zyada votes wali class jeetti hai.
- **Mean se.** Har class $c$ ke chance ka saare $T$ trees par mean lo. Sabse bada mean jeetta hai.

$$m_{c} = \frac{1}{T} \sum_{t=1}^{T} p_{t,c}$$

$p_{t,c}$ tree $t$ ka is loan ke liye class $c$ ko diya chance hai.

**`forest_votes(proba)` likho.** `proba` `(trees, loans, classes)` shape ka float array hai. Har loan ki ek value wale **teen 1-D arrays return karo**: votes wali class, mean wali class, aur us doosri class ka mean chance. Classes 0 se numbered hain.

Har tie **sabse chhote** class number ko jaata hai: ek tree ke andar, vote counts ke beech, aur means ke beech. `1e-9` se kam farak wale means barabar hain. Input mat badalna.
