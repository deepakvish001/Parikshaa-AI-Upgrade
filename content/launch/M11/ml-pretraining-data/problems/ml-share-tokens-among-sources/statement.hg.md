Theek `B` training tokens ko `m` sources me baanto, temperature se naram kiye share aur har source kitni baar padha ja sakta hai uski cap ke saath.

Source `i` me $T_i$ tokens hain. Koi source `E` baar se zyada nahi padha ja sakta, isliye source `i` zyada se zyada $c_i = E \cdot T_i$ tokens de sakta hai. **Chaha hua share** size ke saath badhta hai, temperature $\tau$ se naram:

$$q_i = \frac{T_i^{1/\tau}}{\sum_j T_j^{1/\tau}}$$

Har source se liye tokens $x_i$ ek common level $\lambda$ follow karte hain, aur limit tak pahuncha source wahin ruk jaata hai:

$$x_i = \min(c_i,\ \lambda \cdot q_i), \qquad \sum_i x_i = B$$

$x_i$ ka aisa theek ek set hai. Saari limits milakar bhi `B` se kam hon, to koi nahi.

**`share_budget(T, B, E, tau)` likho.** `T` 1-D integer array hai. $x_i$ ka 1-D float array **return karo**, ya `None` jab `B` tak na pahuncha ja sake. `T` ko mat badalna.
