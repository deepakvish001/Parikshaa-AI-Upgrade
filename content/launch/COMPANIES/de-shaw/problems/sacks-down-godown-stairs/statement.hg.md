Do players seedhiyon par boriyan sarkate hain. **Apni winning first moves gino, aur sabse neeche wale step wali move batao.**

- Steps `0` se `n - 1` tak numbered hain; step `0` farsh hai. Step `i` par `a[i]` boriyan hain.
- Players baari-baari chalte hain. Ek turn me player ek step `i` chunta hai jahan `i ≥ k`, aur uski **ek ya zyada** boriyan **theek `k` steps neeche**, step `i - k` par le jaata hai.
- `k` se neeche wale steps ki boriyan phir kabhi nahi hilti.
- Jo player chal nahi sakta wo **haar jaata hai**.

Dono poori samajhdari se khelte hain, aur pehli baari tumhari hai. Pehli move **winning** hai agar uske baad tumhari jeet pakki ho. Do moves alag hain agar unka step ya boriyon ki ginti alag ho.

Function `winningMoves(n, k, a)` likho (Python aur C me: `winning_moves`) jo winning first moves ki ginti, aisi move ka sabse neecha step aur usme le jaane wali boriyan lautaye.
