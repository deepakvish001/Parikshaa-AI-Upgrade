A festival team prints a large rangoli with one rubber stamp. The stamp `w` has the shape `(kh, kw)`: rows, columns. `w[e, f]` says how much powder it leaves at that place, a whole number from 0 up. The team sets the stamp down `H` times in the row direction and `W` times in the column direction, `H · W` times in all. Stamp `(i, j)`, counted from 0, has its top left corner at row `i · sh` and column `j · sw` of the floor. Where stamps overlap, the powder **adds up**. Where none reaches, there is 0.

The border always looks thin, so nobody judges it. The **inside** is made of the rows from `kh - 1` to `(H - 1) · sh` and the columns from `kw - 1` to `(W - 1) · sw`, both ends included. It can be empty.

A network that enlarges pictures works in the same way, and the same light and dark patches appear in its pictures. So the team wants a report:

- `low` and `high`: the smallest and the largest amount of powder on an inside pixel, both 0 if there is no inside;
- `spots`: how many inside pixels have the amount `high`, 0 if there is no inside;
- `even`: for how many step pairs `(a, b)` with `1 ≤ a ≤ kh` and `1 ≤ b ≤ kw` this stamp gives **the same** amount on every pixel, if the floor and the stamping have no end in any direction. This number does not depend on `H`, `W`, `sh` and `sw`.

**Write `ink_report(w, H, W, sh, sw)`.** Return `low`, `high`, `spots` and `even`. The floor can have more than $10^{14}$ pixels. Do not change the input.

The program around your function reads the cases and prints the results.
