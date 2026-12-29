Absolute discounting wali agle shabd ki probability table banao: har seen word pair thoda deta hai, aur unseen words use aapas me baantte hain.

- `C`, shape `(H, V)`: $C_{ab}$ batata hai ki shabd $b$ pichhle shabd $a$ ke theek baad kitni baar aaya.
- `u`, shape `(V,)`: $u_b$ batata hai ki shabd $b$ kahin bhi kitni baar aaya. Uska share $p(b) = u_b / \sum_j u_j$ hai. `u` aur `C` alag chats se aaye hain, isliye `u` ka `C` ke column sums se milna zaroori nahi.
- `d`: **discount** $d$, 0 aur 1 ke beech ka number.

Row $a$ ke liye $T_a$ uska sum hai. Shabd *seen* hai agar $C_{ab} > 0$ aur *unseen* agar $C_{ab} = 0$. $k_a$ seen words ki ginti hai, $R_a$ unseen words par $p(b)$ ka sum. Rows teen tarah ki hain:

- **Kuch nahi dikha** ($T_a = 0$): har word ke liye $Q_{ab} = p(b)$, aur $\alpha_a = 1$.
- **Dene ke liye koi nahi** ($T_a > 0$ aur har unseen word ka $u_b = 0$ hai, ya koi unseen word hai hi nahi): kuch nahi liya jaata. $Q_{ab} = C_{ab} / T_a$ aur $\alpha_a = 0$.
- **Baaki saari rows:** seen word ko $Q_{ab} = (C_{ab} - d) / T_a$ milta hai. Jo liya gaya wo unseen words ko jaata hai:

$$\alpha_a = \frac{d \cdot k_a / T_a}{R_a} \qquad Q_{ab} = \alpha_a \cdot p(b)$$

$Q$ ki har row ka sum 1 hai.

**`fall_back_table(C, u, d)` likho.** Table $Q$, shape `(H, V)`, aur 1-D array $\alpha$, length `H`, return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur maange gaye cells print karta hai.
