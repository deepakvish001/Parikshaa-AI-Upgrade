The scouts at Tadoba camp have `n` poles standing in one straight row. Pole `i` stands `x[i]` steps from the gate and is `h[i]` hands tall. The poles are listed from the gate outwards.

They will pick **two poles** and tie one sheet between them as a shade wall. The bottom edge of the sheet lies on the ground, and the top edge runs straight from the top of one pole to the top of the other. So the sheet is a trapezium. Poles in between do not disturb it, however tall or short they are.

**Find twice the area of the largest sheet**, that is, the largest value of `(h[i] + h[j]) * (x[j] - x[i])` over all `i < j`.

Write the function `bestSheet(x, h)` (in Python and C: `best_sheet`) that returns this number.
