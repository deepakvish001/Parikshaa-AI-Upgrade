Tree kaatne wale game me jeetne wale pehle cuts gino.

- Bel `n` joints ka tree hai. Joint `1` zameen me; joint `i > 1` ka parent `p[i] < i` ek stem se juda hai.
- Do players baari baari chalte hain. Ek turn me joint `v > 1` aur uske parent ke beech ka stem kaatte hain. Joint `v` aur **usse ugne wala sab** gir jaata hai.
- Jiske paas kaatne ko stem nahi wo haarta hai. Dono sabse achha khelte hain.

Pehla cut, `v` se naam, **winning** hai agar uske baad pehle player ki jeet pakki ho.

**Winning pehle cuts gino aur unme sabse chhota joint batao.** Koi na ho to dono jawab `0`.

Function `winningSnips(n, p)` likho (Python aur C me: `winning_snips`).
