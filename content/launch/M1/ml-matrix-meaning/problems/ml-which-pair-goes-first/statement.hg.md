$ABC$ ke dono bracketing ke multiplications gino aur product saste tareeke se nikaalo.

Poore numbers ki tables:

- `A`, shape `(p, q)`: har shop ne har furniture ke kitne piece order kiye;
- `B`, shape `(q, r)`: ek furniture ko kitne parts chahiye;
- `C`, shape `(r, s)`: ek part ko kitni chhoti cheezein chahiye.

Tables ka order fix hai, par

$$(A B) C = A (B C)$$

`(a, b)` table guna `(b, c)` table me $a \cdot b \cdot c$ multiplications lagte hain. Har ek gino, 0 wale bhi; additions mat gino.

**`cheaper_product(A, B, C)` likho.** **Chaar cheezein return karo:**

1. $(A B) C$ ke multiplications, dono products milakar;
2. $A (B C)$ ke multiplications, dono products milakar;
3. `"AB"` agar $(A B) C$ me kam **ya barabar** lagein, warna `"BC"`;
4. product, shape `(p, s)`, jo tumne chune tareeke se bana.

Kuch tests me doosre tareeke ko 900000000 cells ki table chahiye, jo memory me nahi aati. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
