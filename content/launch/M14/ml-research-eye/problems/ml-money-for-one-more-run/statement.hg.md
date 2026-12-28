Ek team ke paas dam ke paani ka level batane wale model ke `n` variants hain. Variants ke kuch parts saajhe hain, isliye ek variant soch se behtar nikle to uske rishtedaar bhi shayad behtar honge. Paisa sirf **ek aur run** ka hai, kisi ek variant ka. Uske baad team wahi variant ship karegi jo tab sabse achha dikhe. Kaunsa run apni keemat ke laayak hai?

### Team kya maanti hai

Variant $i$ ka asli score pata nahi. Ab tak ka seekha hua sab gin kar, uske baare mein belief ye hai

$$\theta_i = m_i + \sum_{f=1}^{d} A_{if} \cdot g_f + u_i \cdot h_i$$

Saare $g_f$ aur $h_i$ independent standard normal numbers hain. $g_f$ saajhe part $f$ ki anjaan kismat hai, har variant ke liye wahi number; $h_i$ sirf variant $i$ ka hai. Yaani $m_i$ aaj ka expected asli score hai.

### Ek aur run

Variant $i$ ko chalane mein $c_i$ rupaye lagte hain aur ek number dikhta hai: $\theta_i$ plus ek normal error, jiska mean 0 aur standard deviation $t_i$ hai, baaki sab se independent. Phir team probability ke niyamon se **saare** variants ke baare mein apna belief badalti hai, aur wo variant ship karti hai jiska expected asli score ab sabse bada hai. Koi bhi variant ship ho sakta hai, chahe chala ho ya nahi.

Variant $i$ chalane ka **gain** hai

$$G_i = \mathbb{E}[\text{largest expected true score after the run}] - \max_j m_j$$

jahan average us sab par hai jo run dikha sakta hai, aaj ke belief ke hisaab se.

**Do functions likho:**

- `gain(i, m, A, u, t)` $G_i$ return karta hai. `A` ka shape `(n, d)` hai; `m`, `u` aur `t` ka shape `(n,)`; `i` 0 se ginta hai.
- `next_run(m, A, u, t, price)` `gain` ko kaam mein leta hai. Ye saare `n` gains ka array, **per rupaya** sabse bade gain wale variant ka number (1 se ginkar), aur us variant ka gain per 1000 rupaye return karta hai.

Jawab rounding tak exact hona chahiye, random draws ka average nahi. Functions ke aas paas ka program cases padhta hai aur results print karta hai.
