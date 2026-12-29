**Find the bug** in pixel shuffle, which turns extra channels into extra pixels, and its reverse.

`x` is `(N, C · rh · rw, H, W)`, `y` is `(N, C, H · rh, W · rw)`. The `rh · rw` channels of colour `c` stand **together** in `x`; inside the group the row place `i` counts slowly and the column place `j` fast:

$$y[n,\ c,\ h \cdot rh + i,\ w \cdot rw + j] = x[n,\ c \cdot rh \cdot rw + i \cdot rw + j,\ h,\ w]$$

with $0 \le i < rh$, $0 \le j < rw$. The way back uses the same rule (it is also how the gradient of `y` returns to `x`).

The starter has `to_pixels(x, rh, rw)`, which returns `y`, and `to_channels(y, rh, rw)`, which returns `x`. With one colour both are right, and there and back returns the input, so the only test passes. With several colours the colours are mixed up.

**Repair both functions** to follow the rule. Do not change the inputs.
