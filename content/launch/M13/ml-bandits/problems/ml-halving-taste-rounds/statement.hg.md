Successive halving se `k` recipes mein se best chuno, winner serve karo, aur regret nikaalo.

**`taste_and_serve(table, means, budget, horizon)` likho.** `table[a][j]` recipe `a` ki plate `j` (0 se) ko milne wala mark hai; har recipe apni plates order mein use karti hai. Kul `horizon` plates banti hain, unme zyada se zyada `budget` tasting ke liye.

Maano $L$ wo rounds hain jinme `k` recipes se 1 bachti hai, jab $s$ recipes wale round mein $\lceil s/2 \rceil$ bachti hain. To 5 ka 5, 3, 2, 1 hota hai aur $L = 3$.

$s$ bachi recipes wale round mein:

1. Har ek ko barabar **nayi** tasting plates:

$$n = \left\lfloor \frac{\text{budget}}{s \cdot L} \right\rfloor$$

2. **Ab tak ki saari tasting plates** (pichhle rounds bhi) ke average mark se compare karo.
3. Best $\lceil s/2 \rceil$ rakho. `1e-9` ke andar wale average barabar hain; chhota recipe number bachta hai.

Tasting ke baad bachi saari plates winner ki banti hain. Ek hi recipe ho to tasting nahi.

**Regret**: saari `horizon` plates par (best true average − us plate ki recipe ka true average) ka jod, `means` se, jise chunne ke liye kabhi use nahi karte.

**Winner, har recipe ki banayi plates ka array (tasting aur serving milakar), aur regret return karo.** Inputs ko mat badalna.
