Ek khet ke `n` kone hain, boundary par ghoomne ke kram me diye gaye, kisi bhi disha me. Khet **convex** hai: har andar ka angle 180° se chhota hai, to do konon ke beech ki seedhi line khet ke andar hi rehti hai.

**Shoelace formula** kone `(x1,y1), ..., (xm,ym)` wale polygon ka do guna area deta hai: `x_i·y_(i+1) − x_(i+1)·y_i` ke jod ki absolute value, jahan kone `m` ke baad kona `1` aata hai. Ye hamesha poora number hota hai.

Do bhai kone `1` se kone `k` tak ek seedhi medh banate hain, `3 ≤ k ≤ n−1`. Ek hisse ke kone `1..k` hain, doosre ke `k..n` aur `1`.

**Aisa `k` batao ki dono hisse jitne ho sake barabar hon, aur unke do guna area ka farak bhi.** Agar do `k` barabar ache hain, to chhota lo.

Function `fairBund(x, y)` likho (Python aur C me: `fair_bund`).
