Raw loss log aur smooth curve se padhe kuch points se smoothing rule dhundho aur aur points do.

**Do functions likho**, doosra pehle ko use karta hai:

- `start_gaps(y, steps, points)`: har start 0, 1, 2 ke liye saare factors par sabse chhota gap, aur use dene wala factor.
- `read_plot(y, steps, points, asked)`: teen sabse chhote gaps, sahi start, sahi factor, aur `asked` rows par asli curve ki unrounded values.

`y` 1-D floats, `nan` ke saath (logger fail); row 1 par loss hai. `steps`, `asked` 1 se row numbers; `points` 3 decimals wale.

Curve **factor** $w$ wala running average $s$ hai. Loss wali har row:

$$s \leftarrow w \cdot s + (1 - w) \cdot y_k$$

`nan` row skip: $s$ aur curve wahi. $c_k$ = rows 1 se $k$ mein losses. Starts:

- **0, zero.** Row 1 se pehle $s = 0$; curve $s$.
- **1, corrected.** $s = 0$; curve $s / (1 - w^{c_k})$.
- **2, first.** Row 1 se pehle $s = y_1$; curve $s$.

$w$ 900 numbers `0.100, 0.101, ..., 0.999` mein se ek. Rule ka **gap** padhe points se sabse bada absolute farak. Sahi rule ka gap zyada se zyada `0.0005` (rounding); baaki saare 2700 rules ka kam se kam `0.001`. Inputs ko mat badalna.
