Kneser-Ney smoothing wali agle shabd ki probability table banao: shabd ka base share is par nirbhar hai ki wo **kitne alag** pichhle shabdon ke baad aaya, is par nahi ki kitni baar aaya.

Input `M` pairs hain: shabd `later[i]` shabd `earlier[i]` ke theek baad aaya. Pichhle shabdon ki ids `0` se `H - 1` hain, agle shabdon ki `0` se `V - 1`.

- $C_{ab}$ batata hai ki kitne pairs $(a, b)$ hain, aur $T_a$ kitne $a$ se shuru hote hain;
- $f_b$ un **alag** $a$ ki ginti hai jinke liye $C_{ab} > 0$: $b$ ke dost;
- $F$ saare $f_b$ ka sum hai, aur $K$ un shabdon ki ginti jinka $f_b > 0$.

Pehle har agle shabd ko ek base share milta hai. Dost hon to wo $e$ dost khota hai, aur jo liya gaya wo saare `V` shabdon me barabar bantta hai:

$$g(b) = \frac{\max(f_b - e, 0)}{F} + \frac{e \cdot K}{F} \cdot \frac{1}{V}$$

Phir har pair ek discount deta hai jo uski ginti par nirbhar hai. `d` me teen numbers hain: $\delta(1) = d_0$, $\delta(2) = d_1$, har $c \ge 3$ ke liye $\delta(c) = d_2$, aur $\delta(0) = 0$. Row jo deti hai wo base shares ke hisaab se wapas milta hai:

$$\lambda_a = \frac{\sum_b \delta(C_{ab})}{T_a} \qquad P_{ab} = \frac{C_{ab} - \delta(C_{ab})}{T_a} + \lambda_a \cdot g(b)$$

Agar $a$ ke baad kuch nahi dikha ($T_a = 0$), to $\lambda_a = 1$ aur $P_{ab} = g(b)$. Agar ek bhi pair nahi hai, to $g(b) = 1/V$. $P$ ki har row ka sum 1 hai.

**`friends_table(earlier, later, H, V, d, e)` likho.** Table $P$, shape `(H, V)`, aur 1-D array $\lambda$, length `H`, return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur maange gaye cells print karta hai.
