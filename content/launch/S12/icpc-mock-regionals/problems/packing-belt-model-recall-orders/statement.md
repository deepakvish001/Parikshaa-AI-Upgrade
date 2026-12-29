**Process `q` orders on a line of parts. For every order of kind 2 or 3, give the number of the part taken, or `-1` if the belt is empty. After these, give the number of parts still on the belt.**

The belt is empty at the start. The orders:

- `1 t`: a new part of model `t` is put at the **back**. Parts are numbered `1, 2, 3, ...` in the order they are put on the belt.
- `2 0`: the part at the **front** is taken.
- `3 0`: the part at the **back** is taken.
- `4 t`: model `t` is recalled. **All parts of model `t` that are on the belt now** are removed. Parts of model `t` put later are fine.

Write the function `serveBelt(q, kind, model)` (in Python and C: `serve_belt`) that returns this list.
