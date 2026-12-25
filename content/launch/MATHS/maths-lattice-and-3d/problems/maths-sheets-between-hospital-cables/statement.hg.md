Hospital ke ek hall me `n` seedhe cables ek hi hook se latke hain. Hook ko `(0, 0, 0)` par rakho. Cable `i` integer point `a_i = (x_i, y_i, z_i)` par khatam hoti hai, to cable ek **vector** hai.

Do vectors `a` aur `b` ke:
- **dot product** `a · b = x_a·x_b + y_a·y_b + z_a·z_b`, ek number;
- **cross product** `a × b = (y_a·z_b − z_a·y_b, z_a·x_b − x_a·z_b, x_a·y_b − y_a·x_b)`, ek vector.

Do cables ke beech ki flat sheet wo parallelogram hai jiski sides `a` aur `b` hain. Uska area `a × b` ki length hai, to uska **squared area** `a × b` ke teeno parts ke squares ka jod hai.

**Cables ke saare pairs `i < j` ke squared area jodo, aur modulo `10^9 + 7` print karo.**

Function `sheetTotal(points)` likho (Python aur C me: `sheet_total`).
