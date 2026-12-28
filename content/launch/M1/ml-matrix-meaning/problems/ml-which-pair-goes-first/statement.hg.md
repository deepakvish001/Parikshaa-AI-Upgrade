Ek carpenter ke paas whole numbers ki teen tables hain:

- `A`, shape `(p, q)`: har shop ne har furniture ke kitne piece order kiye,
- `B`, shape `(q, r)`: furniture ke ek piece mein har part kitna lagta hai,
- `C`, shape `(r, s)`: ek part mein har chhoti cheez (screws, nails, clips) kitni lagti hai.

Product $A B C$ batata hai ki har shop ke order mein har chhoti cheez kitni lagegi. Tables isi kram mein rahengi, par brackets do tarah se lag sakte hain, aur dono ka result ek hi hai:

$$(A B) C = A (B C)$$

Mehnat ek jaisi nahi hai. Shape `(a, b)` ki table guna shape `(b, c)` ki table mein $a \cdot c$ cells hote hain, aur har cell mein $b$ multiplications lagte hain: kul $a \cdot b \cdot c$. Har multiplication gino, 0 wale bhi, aur additions mat gino.

**`cheaper_product(A, B, C)` likho.** Chaar cheezein return karo:

1. $(A B) C$ ke multiplications, dono products ke milakar,
2. $A (B C)$ ke multiplications, dono products ke milakar,
3. text `"AB"` agar $(A B) C$ mein kam **ya barabar** lagte hain, warna `"BC"`,
4. product, shape `(p, s)`, usi tarike se bana hua jo tumne chuna.

Kuch tests mein doosre tarike ko 900000000 cells ki table chahiye, jo memory mein nahi aati. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
