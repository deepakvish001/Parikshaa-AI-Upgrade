A sound mixer has a table `mix`. Each **row** is a speaker and each **column** is an instrument; the number tells how loud that instrument is in that speaker. The sound man also has a line of knobs. Each knob multiplies something by its value.

In matrix words, the knobs $d_1, d_2, \dots$ sit on the diagonal of a square table $D$, and every other cell of $D$ is 0. Such a table is called **diagonal**. If all the knobs are 1, it is the **identity** $I$, which changes nothing. There are two places to put $D$:

- side `L`: the answer is $D \cdot \text{mix}$. There is one knob for each **speaker**, and knob $i$ multiplies the whole **row** $i$.
- side `R`: the answer is $\text{mix} \cdot D$. There is one knob for each **instrument**, and knob $j$ multiplies the whole **column** $j$.

**Write `turn_knobs(mix, knobs, side)`.** `mix` is a float array of shape `(m, n)`, `knobs` is a 1-D float array, of length `m` for side `"L"` and `n` for side `"R"`. Return the new table, of shape `(m, n)`. Do not change the inputs.

Do not build $D$: with 40000 speakers it would have 1600000000 cells, and almost all of them would be 0.

The program around your function reads the cases and prints the results.
