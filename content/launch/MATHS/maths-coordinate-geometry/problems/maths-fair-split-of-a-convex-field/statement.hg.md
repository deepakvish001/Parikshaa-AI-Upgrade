Ek convex khet ko kone `1` se kone `k` tak ek seedhi line se kaata jaata hai. **Aisa `k` dhoondho ki dono hisse jitne ho sake barabar hon, aur `k` ke saath unke do guna area ka farak print karo.**

- Khet ke `n` kone hain, boundary ke order me diye gaye, clockwise ya anticlockwise.
- **Convex** matlab har andar ka angle 180° se chhota hai, to do konon ke beech ki line andar hi rehti hai.
- `3 ≤ k ≤ n−1`. Ek hisse ke kone `1..k` hain, doosre ke `k..n` aur `1`.
- Agar `k` ki do values barabar achhi hon, to chhoti lo.

**Shoelace formula:** polygon `(x1,y1), ..., (xm,ym)` ka do guna area `x_i·y_(i+1) − x_(i+1)·y_i` ke jod ki absolute value hai, jahan kone `m` ke baad kona `1` aata hai. Ye hamesha poora number hota hai.

Function `fairBund(x, y)` likho (Python aur C me: `fair_bund`).
