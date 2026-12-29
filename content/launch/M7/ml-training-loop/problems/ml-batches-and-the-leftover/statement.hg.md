Di hui shuffled order ke hisaab se dataset ko mini-batches mein kaato.

**`kiln_loads(x, y, order, size, keep_last)` likho.**

- `x` `(n, d)` shape ka float array hai, har sample ki ek row. `y` ka shape `(n,)` hai, har row ka target.
- `order` mein row numbers `0` se `n - 1` tak hain, pehle se mixed. Row `order[0]` pehle aati hai, phir `order[1]`, aur aage.
- Har batch us order ki agli `size` rows leta hai. End mein `size` se kam rows bach sakti hain. `keep_last` `True` ho to unka ek aakhri chhota batch banta hai; `False` ho to chhod di jaati hain.

**Return karo** `(xb, yb)` pairs ki list, har batch ka ek, order mein. Ek row wale batch mein bhi `xb` ka shape `(rows, d)` hai, aur `yb` ka `(rows,)`. List khaali ho sakti hai. Inputs ko mat badalna.
