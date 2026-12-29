Har depot ko uske stalls ke mean par le jao.

Jagah `d` poore numbers ki row hai. $S_j$ depot $j$ ke stalls aur $|S_j|$ unki ginti:

$$c_j = \frac{1}{|S_j|} \sum_{i \in S_j} x_i$$

$x_i$ stall $i$ ki row hai. **Bina stall wala depot wahin rehta hai.**

**`move_depots(stalls, owner, depots)` likho.** `stalls` `(n, d)` shape ka whole-number array hai. `owner` ka shape `(n,)`, `owner[i]` stall `i` ke depot ka row number, `0` se. `depots` `(k, d)` shape mein purani jagahon ka whole-number array. **Nayi jagahein return karo**, shape `(k, d)`; wo poore numbers hona zaroori nahi. Inputs mat badalna.
