Purani chats mein `kal` ke baad `milte` ya `subah` aaya, `chai` kabhi nahi. Seedhe shares wala model `kal chai` ko namumkin kehta. Isliye dekha hua har pair thoda deta hai, aur jo shabd `kal` ke baad kabhi nahi dikhe wo use aapas mein baantte hain, aam shabdon ko zyada milta hai.

`C` ka shape `(H, V)` hai: $C_{ab}$ batata hai ki shabd $b$ pichhle shabd $a$ ke theek baad kitni baar aaya. `u` ka shape `(V,)` hai: $u_b$ batata hai ki shabd $b$ kahin bhi kitni baar aaya, aur $p(b) = u_b / \sum_j u_j$ uska share hai. Dono alag chats se aaye hain, isliye `u` ka `C` ke column sums se milna zaroori nahi. **Discount** $d$ 0 aur 1 ke beech ka number hai.

Ek row $a$ ke liye $T_a$ uska sum hai. Shabd *seen* hai agar $C_{ab} > 0$ aur *unseen* agar $C_{ab} = 0$. $k_a$ seen shabdon ki ginti hai, aur $R_a$ unseen shabdon par $p(b)$ ka sum. Rows teen tarah ki hain:

- **Kuch nahi dikha** ($T_a = 0$): har shabd ke liye $Q_{ab} = p(b)$, aur $\alpha_a = 1$.
- **Dene ke liye koi nahi** ($T_a > 0$ aur har unseen shabd ka $u_b = 0$ hai, ya koi unseen shabd hai hi nahi): kuch nahi liya jaata. $Q_{ab} = C_{ab} / T_a$ aur $\alpha_a = 0$.
- **Baaki saari rows:** seen shabd ko $Q_{ab} = (C_{ab} - d) / T_a$ milta hai. Jitna liya gaya wo unseen shabdon ko diya jaata hai:

$$\alpha_a = \frac{d \cdot k_a / T_a}{R_a} \qquad Q_{ab} = \alpha_a \cdot p(b)$$

$Q$ ki har row ka sum 1 hai.

**`fall_back_table(C, u, d)` likho.** Table $Q$, shape `(H, V)`, aur 1-D array $\alpha$, length `H`, return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur maange gaye cells print karta hai.
