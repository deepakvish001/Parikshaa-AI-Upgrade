Ek maidan mein panchhiyon ke do jhund baithe hain. Unhe ek jhund maanne se pehle hum poochte hain ki wo kitni door hain. Iske chaar aam jawab hain.

Jhund $A$ mein $n$ panchhi hain aur jhund $B$ mein $m$ panchhi. $d(a, b)$ panchhi $a$ aur panchhi $b$ ke beech ki seedhi line wali distance hai.

- **single**: $A$ ke $a$ aur $B$ ke $b$ wale saare pairs mein sabse chhoti $d(a, b)$
- **complete**: unhi saare pairs mein sabse badi $d(a, b)$
- **average**: saare $n \cdot m$ pairs par $d(a, b)$ ka mean
- **Ward**: dono jhund ek ho jaayen to kul squared phailaav kitna badhta hai

Ward ke liye $\bar{a}$ aur $\bar{b}$ dono jhundon ke mean point hain. Badhat ye hai:

$$\text{ward} = \frac{n \cdot m}{n + m} \cdot \|\bar{a} - \bar{b}\|^2$$

Iska square root nahi lena hai.

**`four_gaps(A, B)` likho.** `A` ka shape `(n, d)` hai aur `B` ka `(m, d)`: har panchhi ki ek row, har coordinate ka ek column. Chaaron numbers single, complete, average, Ward ke kram mein return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
