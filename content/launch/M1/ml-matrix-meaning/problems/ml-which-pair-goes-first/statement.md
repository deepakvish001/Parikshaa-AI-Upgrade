A carpenter has three tables of whole numbers:

- `A`, shape `(p, q)`: how many pieces of each furniture every shop ordered,
- `B`, shape `(q, r)`: how many of each part one piece of furniture needs,
- `C`, shape `(r, s)`: how many of each small thing (screws, nails, clips) one part needs.

The product $A B C$ tells how many of each small thing every shop's order needs. The tables must stay in this order, but there are two ways to put the brackets, and both give the same result:

$$(A B) C = A (B C)$$

The work is not the same. A table of shape `(a, b)` times a table of shape `(b, c)` has $a \cdot c$ cells, and each cell takes $b$ multiplications: $a \cdot b \cdot c$ in all. Count every multiplication, also those by 0, and do not count additions.

**Write `cheaper_product(A, B, C)`.** Return four things:

1. the multiplications of $(A B) C$, both products together,
2. the multiplications of $A (B C)$, both products together,
3. the text `"AB"` if $(A B) C$ takes fewer **or equally many**, otherwise `"BC"`,
4. the product, of shape `(p, s)`, made in the way you chose.

In some tests the other way needs a table with 900000000 cells, which does not fit in memory. Do not change the inputs.

The program around your function reads the cases and prints the results.
