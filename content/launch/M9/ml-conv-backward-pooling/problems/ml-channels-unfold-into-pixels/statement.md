A cricket stadium has a large LED board. A network makes a small picture with many channels, and a last step without any weights turns the extra channels into extra pixels: `rh` times as many rows and `rw` times as many columns.

The small picture `x` has the shape `(N, C · rh · rw, H, W)`: pictures, channels, rows, columns. The large picture `y` has the shape `(N, C, H · rh, W · rw)`. The `rh · rw` channels of colour `c` stand **together** in `x`. Inside this group the place `i` in the row direction counts slowly and the place `j` in the column direction counts fast:

$$y[n,\ c,\ h \cdot rh + i,\ w \cdot rw + j] = x[n,\ c \cdot rh \cdot rw + i \cdot rw + j,\ h,\ w]$$

with $0 \le i < rh$ and $0 \le j < rw$. The way back, from `y` to `x`, uses the same rule. It is also how the gradient of `y` returns to `x`.

**Find the bug.** The starter holds two functions, `to_pixels(x, rh, rw)`, which returns `y`, and `to_channels(y, rh, rw)`, which returns `x`. With one colour both give the right numbers. Going to pixels and back always returns the picture that went in, so the team's only test passes. But on the stadium's colour board the colours are mixed up. **Repair both functions** so that they follow the rule above. Do not change the inputs.

The program around your functions reads the cases and prints the results.
