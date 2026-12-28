Ek loan desk har loan ke baare mein kai decision trees se poochta hai. Har loan ke liye har tree har class ka ek chance deta hai, jaise "paisa lautayega" ke liye 0.7, "der se dega" ke liye 0.2 aur "kabhi nahi dega" ke liye 0.1. Ek loan ke liye ek tree ke chances ka jod 1 hota hai.

Kai trees se ek jawab banane ke do tareeke hain:

- **Vote se.** Har tree us class ko vote deta hai jiska chance uske apne hisaab se sabse bada hai. Sabse zyada vote wali class jeetti hai.
- **Mean se.** Har class $c$ ke liye saare $T$ trees par uske chance ka mean lo. Sabse bade mean wali class jeetti hai.

$$m_{c} = \frac{1}{T} \sum_{t=1}^{T} p_{t,c}$$

Yahan $p_{t,c}$ wo chance hai jo tree $t$ is loan ke liye class $c$ ko deta hai.

**`forest_votes(proba)` likho.** `proba` ek float array hai jiska shape `(trees, loans, classes)` hai. Teen 1-D arrays return karo, har loan ke liye ek value: vote se chuni class, mean se chuni class, aur us doosri class ka mean chance. Classes 0 se gini jaati hain.

Har tie mein **sabse chhota** class number jeetta hai: ek tree ke andar, vote ki ginti mein, aur means ke beech. `1e-9` se kam farq wale do means barabar maane jaate hain. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
