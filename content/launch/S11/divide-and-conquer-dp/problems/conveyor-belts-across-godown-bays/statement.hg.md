`n` boriyan position `1` se `n` par ek line me hain, aur bori `i` me fasal type `crop[i]` hai. Line ko theek `k` **bays** me kaato: har bay boriyon ka lagataar, non-empty hissa, aur har bori ek bay me.

Har bay me jo bhi fasal type hai, uski apni belt lagti hai, **us bay me** us type ki pehli bori se aakhri bori tak. Uski lambai un dono positions ka difference hai, to akeli bori ko `0` lambai chahiye. Alag bays ki belts kabhi nahi judti.

**Sabse kam total belt lambai batao.**

Function `beltLength(n, k, crop)` likho (Python aur C me: `belt_length`) jo ye lambai lautaye.
