Layers ki chain mein shapes follow karo aur pehli layer dhoondho jo fit nahi hoti.

- Input `X` ka shape `(n, d)`.
- Layer ke weights `W` `(d_in, d_out)` aur bias `b` `(d_out,)`.
- Output $Z = X W + b$ (`Z = X @ W + b`), shape `(n, d_out)`, jo agli layer ka input.

Layer tab **fit** hai jab `d_in` usme aane wale columns ke barabar ho.

**`layer_shapes(n, d, weights)` likho.** `weights` pairs `(rows, columns)` ki list hai, har layer ke `W` ka shape. Kram mein chalo aur pehli fit na hone wali par ruko. **Do cheezein return karo:**

1. rukne se pehle ki har layer ka ek triple `(length of b, rows of Z, columns of Z)`;
2. fit na hone wali layer ka number, ginti 1, se shuru; sab fit hon to `0`.
