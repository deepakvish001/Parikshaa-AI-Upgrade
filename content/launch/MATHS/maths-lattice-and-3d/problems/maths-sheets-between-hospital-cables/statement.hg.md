`(0, 0, 0)` par lage hook se `n` cables latke hain; cable `i` integer point `a_i = (x_i, y_i, z_i)` par khatam hoti hai, yaani wo ek **vector** hai.

Do vectors `a` aur `b` ke liye:

- **dot product** `a · b = x_a·x_b + y_a·y_b + z_a·z_b`, ek number;
- **cross product** `a × b = (y_a·z_b − z_a·y_b, z_a·x_b − x_a·z_b, x_a·y_b − y_a·x_b)`, ek vector.

Do cables ke beech ki sheet wo parallelogram hai jiski sides `a` aur `b` hain. Uska area `a × b` ki length hai, to **squared area** `a × b` ke teeno parts ke squares ka jod hai.

**Cables ke saare pairs `i < j` ke squared area jodo, aur modulo `10^9 + 7` print karo.**

Function `sheetTotal(points)` likho (Python aur C me: `sheet_total`).
