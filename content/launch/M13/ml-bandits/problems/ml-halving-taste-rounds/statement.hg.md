Ek hostel mess ke paas pulao ki `k` recipes hain aur wo kul `horizon` plates banayega. Unmein se zyada se zyada `budget` plates **tasting** ke liye hain; tasting ke baad bachi saari plates jeetne wali ek recipe se banti hain.

Tasting rounds mein hoti hai, aur kamzor recipes jaldi bahar ho jaati hain. Maano $L$ utne rounds hain jitne `k` recipes se 1 tak aane mein lagte hain, jab $s$ recipes wala round $\lceil s/2 \rceil$ rakhta hai. Jaise 5 recipes 5, 3, 2, 1 jaati hain aur $L = 3$.

Jis round mein $s$ recipes bachi hain:

1. Har bachi recipe ko barabar ginti mein **nayi** tasting plates milti hain:

$$n = \left\lfloor \frac{\text{budget}}{s \cdot L} \right\rfloor$$

2. Recipes ko **ab tak ki saari tasting plates** ke average mark se compare karo, pichhle rounds bhi milakar.
3. Sabse achhi $\lceil s/2 \rceil$ rakho. Jin averages mein `1e-9` tak ka farq ho wo barabar hain, aur tab chhote number wali recipe rukti hai.

`table[a][j]` wo mark hai jo recipe `a` ki plate number `j` ko milta hai, `j` 0 se. Har recipe apni plates kram se use karti hai. Mess sirf unhi plates ke marks dekhta hai jo usne tasting ke liye banayi.

Ant mein hum plan ko asli averages `means` se jaanchte hain, jo mess kabhi nahi dekhta. **Regret** saari `horizon` plates par ye sum hai: sabse bada asli average minus us plate ki recipe ka asli average.

**`taste_and_serve(table, means, budget, horizon)` likho.** Winner return karo, har recipe ki bani plates ki ginti ka array (tasting aur serving milakar), aur regret. Ek hi recipe ho to tasting nahi hoti. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
