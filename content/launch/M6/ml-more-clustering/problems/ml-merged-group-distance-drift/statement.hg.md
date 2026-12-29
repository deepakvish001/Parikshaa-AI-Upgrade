Average-linkage clustering theek karo. `table[i][j]` stalls $i$ aur $j$ ke beech paidal time hai; har stall shuru mein apna group hai.

$$D(A, B) = \frac{1}{|A| \cdot |B|} \sum_{a \in A} \sum_{b \in B} \text{table}[a][b]$$

Har step sabse chhote $D$ wale do groups jodta hai aur $D$ ko jod ki **height** likhta hai, jab tak ek group na bache ($n - 1$ heights).

Program galat jawab deta hai:

- 2 ya 3 stalls par har height sahi hai.
- Badi tables mein pehli heights sahi; baad wali kabhi thodi zyada, kabhi kam.
- Ye crash nahi hota, aur kuch badi tables par saari heights sahi aati hain.

**Galti dhoondho aur `join_heights(table)` theek karo.** `table` `(n, n)` shape ka symmetric integer array hai, diagonal par zeros. Jod ke kram mein **`n - 1` heights return karo**. Input mat badalna. Naya bhi likh sakte ho.

Har test mein har step par ek hi joda strictly sabse paas hai, isliye ties ka rule nahi chahiye.
