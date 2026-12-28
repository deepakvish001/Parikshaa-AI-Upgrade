Har chai stall ko apna depot pata hai. Ab har depot un stalls ke beech mein jaata hai jinhe wo doodh deta hai, taaki doodh ki van kam chale.

Ek jagah `d` whole numbers ki row hai. Maano $S_j$ un stalls ka set hai jo depot $j$ ke hain, aur $|S_j|$ unki ginti. Depot ki nayi jagah unki rows ka mean hai, column ke hisaab se:

$$c_j = \frac{1}{|S_j|} \sum_{i \in S_j} x_i$$

Yahan $x_i$ stall $i$ ki row hai. Jis depot ka **koi stall nahi, wo bilkul wahin rehta hai jahan tha**.

**`move_depots(stalls, owner, depots)` likho.** `stalls` whole numbers ka array hai, shape `(n, d)`. `owner` ki shape `(n,)` hai, aur `owner[i]` stall `i` ke depot ka row number hai, `0` se gina hua. `depots` whole numbers ka array hai, shape `(k, d)`, jisme purani jagahein hain. Nayi jagahein shape `(k, d)` ke array mein return karo. Unka whole number hona zaroori nahi. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
