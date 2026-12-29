For $ABC$, count the multiplications of both bracketings and compute the product the cheaper way.

The whole-number tables are:

- `A`, shape `(p, q)`: pieces of each furniture ordered by every shop;
- `B`, shape `(q, r)`: parts one piece of furniture needs;
- `C`, shape `(r, s)`: small things one part needs.

The order of the tables is fixed, but

$$(A B) C = A (B C)$$

A table `(a, b)` times a table `(b, c)` takes $a \cdot b \cdot c$ multiplications. Count every multiplication, also those by 0, and do not count additions.

**Write `cheaper_product(A, B, C)`.** **Return four things:**

1. the multiplications of $(A B) C$, both products together;
2. the multiplications of $A (B C)$, both products together;
3. `"AB"` if $(A B) C$ takes fewer **or equally many**, otherwise `"BC"`;
4. the product, of shape `(p, s)`, made the way you chose.

In some tests the other way needs a table with 900000000 cells, which does not fit in memory. Do not change the inputs. The surrounding program reads the cases and prints the results.
