Gaane ki line ke har typed version ko is par score do ki usme sahi line ke kitne chhote **letters** ke tukde milte hain, taaki `dhire` aur `dheere` ko bhi kuch mile.

Ek **true** line hai aur `k` **tries**. Pehle har line se **saare spaces nikaalo**, taaki tukda do shabdon ki seema paar kar sake. **Order** $n$ ka tukda $n$ saath saath wale letters hain; $L$ letters wali line me aise $L - n + 1$ tukde hote hain jab $n \le L$.

Ek try aur 1 se `top` tak ke har order $n$ ke liye:

- Agar true line ya try me $n$ se kam letters hain, to is try ke liye ye order **chhod diya jaata hai**.
- Warna $c_n$ common tukdon ki ginti hai: jo tukda ek line me $x$ baar aur doosri me $y$ baar hai, wo $\min(x, y)$ baar gina jaata hai. Tab $P_n$ hai $c_n$ bhaag try ke tukdon ki ginti, aur $R_n$ hai $c_n$ bhaag true line ke tukdon ki ginti.

$K$ rakhe gaye orders ka set hai. Pehle means lo, phir diye gaye $\beta$ se ek baar jodo:

$$P = \frac{1}{|K|} \sum_{n \in K} P_n, \quad R = \frac{1}{|K|} \sum_{n \in K} R_n, \quad F = \frac{(1 + \beta^2) \cdot P \cdot R}{\beta^2 \cdot P + R}$$

Agar $P = R = 0$, ya try khaali hone se koi order nahi bacha, to $F = 0$.

**`spelling_scores(truth, tries, top, beta)` likho.** `truth` string hai aur `tries` strings ki list, sab me spaces abhi bhi hain. Har try ka $F$, order me, return karo.
