Multiply a table by a diagonal matrix from the left or the right, without building that matrix.

In the table `mix`, each **row** is a speaker and each **column** an instrument. Knobs $d_1, d_2, \dots$ sit on the diagonal of a square table $D$ whose other cells are 0: a **diagonal** table. If every knob is 1, it is the **identity** $I$.

- side `L`: the answer is $D \cdot \text{mix}$. One knob per **speaker**; knob $i$ multiplies the whole **row** $i$.
- side `R`: the answer is $\text{mix} \cdot D$. One knob per **instrument**; knob $j$ multiplies the whole **column** $j$.

**Write `turn_knobs(mix, knobs, side)`.** `mix` is a float array of shape `(m, n)`. `knobs` is a 1-D float array of length `m` for side `"L"` and `n` for side `"R"`.

**Return the new table, of shape `(m, n)`.** Do not change the inputs.

Do not build $D$: with 40000 speakers it has 1600000000 cells, almost all 0. The surrounding program reads the cases and prints the results.
