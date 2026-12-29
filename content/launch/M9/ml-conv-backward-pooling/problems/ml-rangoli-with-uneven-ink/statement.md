Report how unevenly a transposed convolution (stamping a kernel with a stride) covers the output.

The stamp `w` is `(kh, kw)`; `w[e, f]` is the powder left at that place, a whole number from 0 up. It is set down `H` times down and `W` times across. There are `H · W` stampings. Stamp `(i, j)`, from 0, has its top left corner at row `i · sh`, column `j · sw`. Overlaps **add up**; unreached places are 0.

The **inside** is rows `kh - 1` to `(H - 1) · sh` and columns `kw - 1` to `(W - 1) · sw`, ends included. It can be empty.

Report:

- `low`, `high`: smallest and largest amount on an inside pixel, both 0 if no inside;
- `spots`: how many inside pixels have `high`, 0 if no inside;
- `even`: for how many step pairs `(a, b)`, `1 ≤ a ≤ kh` and `1 ≤ b ≤ kw`, this stamp gives **the same** amount on every pixel if floor and stamping are endless in all directions. This does not depend on `H`, `W`, `sh`, `sw`.

**Write `ink_report(w, H, W, sh, sw)`.** Return `low`, `high`, `spots`, `even`. The floor can have more than $10^{14}$ pixels. Do not change the input.
