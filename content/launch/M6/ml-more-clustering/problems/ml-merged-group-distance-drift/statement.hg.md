Ek program chai ke stalls ko paidal chalne ke time se groups mein baantta hai. `table[i][j]` stalls $i$ aur $j$ ke beech ka chalne ka time hai. Shuru mein har stall apna alag group hai.

Do groups $A$ aur $B$ ke beech ki distance **saare** pairs par chalne ke time ka mean hai, jahan har pair mein dono groups se ek ek stall hai:

$$D(A, B) = \frac{1}{|A| \cdot |B|} \sum_{a \in A} \sum_{b \in B} \text{table}[a][b]$$

Har step mein sabse chhoti $D$ wale do groups ek ho jaate hain, aur wahi $D$ us jod ki **height** ke roop mein likhi jaati hai. Ye ek group bachne tak chalta hai, isliye $n - 1$ heights hoti hain.

Editor wale program ko yahi karna chahiye, par uske jawab galat hain. Team batati hai:

- 2 ya 3 stalls par har height sahi hai.
- Badi tables par pehli heights sahi hain. Baad wali kabhi thodi zyada hoti hain aur kabhi thodi kam.
- Program kabhi crash nahi hota, aur kuch badi tables par saari heights sahi hoti hain.

**Galti dhoondho aur `join_heights(table)` ko theek karo.** `table` `(n, n)` shape ka symmetric integer array hai jiske diagonal par zero hain. `n - 1` heights jodon ke kram mein return karo. Input ko mat badalna. Tum function naye sire se bhi likh sakte ho.

Har test mein har step par groups ka ek hi pair sabse paas hota hai, isliye ties ka koi rule nahi chahiye. Function ke aas paas ka program cases padhta hai aur result print karta hai.
