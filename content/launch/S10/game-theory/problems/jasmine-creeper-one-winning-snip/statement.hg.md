Chameli ki ek bel `n` jodon (joints) wala tree hai. Jod `1` zameen me hai, aur jod `i > 1` apne parent `p[i] < i` se ek tehni ke zariye ugta hai.

Do maali baari baari khelte hain. Apni baari par maali ek tehni kaatta hai, jo kisi jod `v > 1` aur uske parent ke beech hai. Jod `v` aur **us par ugi har cheez** gir jaati hai. Jise kaatne ko koi tehni nahi milti wo haar jaata hai. Dono sabse achha khelte hain.

Pehla kaat, jise uske jod `v` se pehchante hain, **jeetne wala** hai agar uske baad pehle maali ki jeet pakki ho.

**Jeetne wale pehle kaat gino aur unme sabse chhota jod batao.** Agar koi nahi hai to dono jawab `0` hain.

Function `winningSnips(n, p)` likho (Python aur C me: `winning_snips`).
