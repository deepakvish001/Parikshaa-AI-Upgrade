Saaf kiye archive mein `m` sources hain: shehar ke akhbaar, gaon ke weekly, purani magazines. Source `i` mein $T_i$ tokens hain. Ek training run theek `B` tokens padhega, aur koi source `E` baar se zyada nahi padha ja sakta, isliye source `i` zyada se zyada $c_i = E \cdot T_i$ tokens de sakta hai.

Source ka **chaha hua share** uske size ke saath badhta hai, ek temperature $\tau$ se naram karke:

$$q_i = \frac{T_i^{1/\tau}}{\sum_j T_j^{1/\tau}}$$

Har source se liye gaye tokens $x_i$ ek hi saanjhe level $\lambda$ ke hisaab se chalte hain, aur jo source apni limit tak pahunch jaaye wo wahin ruk jaata hai:

$$x_i = \min(c_i,\ \lambda \cdot q_i), \qquad \sum_i x_i = B$$

Aise $x_i$ ka theek ek hi set hota hai. Agar saari limits milkar bhi `B` se kam hon, to koi nahi hota.

**`share_budget(T, B, E, tau)` likho.** `T` 1-D integer array hai. $x_i$ ka 1-D float array return karo, ya `None` jab `B` tak pahunchna mumkin na ho. `T` ko mat badalna.
