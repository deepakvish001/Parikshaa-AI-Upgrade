A report shows a smooth loss curve. You have the raw log of that run and a few points read off the curve, with 3 decimals. The report does not say how the curve was smoothed. Find out, then give points of the curve that nobody read off.

### The curve

The log has rows $1$ to $n$; row $k$ holds the loss $y_k$, or `nan` when the logger failed. Row 1 always has a loss. The curve comes from a running average $s$ with a **factor** $w$. Going down the log, each row with a loss does

$$s \leftarrow w \cdot s + (1 - w) \cdot y_k$$

A `nan` row is skipped: $s$ stays as it is, and the curve repeats its last value there. Let $c_k$ be the number of losses in rows $1$ to $k$, `nan` rows not counted. The curve started in one of three ways:

- **0, zero.** $s = 0$ before row 1, and the curve at row $k$ is $s$.
- **1, corrected.** $s = 0$ before row 1, and the curve at row $k$ is $s / (1 - w^{c_k})$.
- **2, first.** $s = y_1$ before row 1, and the curve at row $k$ is $s$.

The factor is one of the 900 numbers `0.100, 0.101, ..., 0.999`.

### Which rule fits

The **gap** of a rule (a start and a factor) is the largest absolute difference between its curve and the points that were read off. The true rule has a gap of at most `0.0005`, because of the rounding. Every other one of the 2700 rules has a gap of at least `0.001`.

**Write two functions**, the second using the first:

- `start_gaps(y, steps, points)` returns three gaps and three factors: for each start 0, 1, 2 the smallest gap over all factors, and the factor that gives it.
- `read_plot(y, steps, points, asked)` returns the three smallest gaps, the true start, the true factor, and the unrounded values of the true curve at the rows `asked`.

`y` is a 1-D float array with `nan` in it, `steps` and `asked` are 1-D arrays of row numbers counted from 1, `points` is a 1-D float array. Do not change the inputs. The program around your functions reads the cases and prints the results.
