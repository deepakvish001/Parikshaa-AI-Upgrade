Har student ka khaana kab taiyaar hoga, ya lambi line dekh kar chale jaane par `-1`, ye nikaalo.

Ek counter ek baar me ek student ko serve karta hai, line me lagne ke order me. `n` students ek ke baad ek aate hain. Student `i` minute `t[i]` par aata hai, use `d[i]` minute chahiye aur uski limit `p[i]` hai.

Aate hi student counter par sabko ginta hai: jise serve ho raha hai aur saare wait karne wale. Ginti `p[i]` se **zyada** ho to wo hamesha ke liye chala jaata hai. Warna line ke end me lagta hai.

Jiska khaana minute `m` par taiyaar hota hai wo minute `m` par nikal jaata hai, to minute `m` par aane wala use nahi ginta. Counter khaali hote hi agla shuru hota hai.

**Har student ka ready minute order me lautao, chale jaane walon ke liye `-1`.**

Function `foodMinutes` likho jise arrays `t`, `d` aur `p` milte hain.
