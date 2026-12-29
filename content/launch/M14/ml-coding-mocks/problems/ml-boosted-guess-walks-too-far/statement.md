Repair `boost(x, y, x_new, rounds, rate)`. It guesses a colony's evening power use, starting flat and mending the guess round by round. The training error should never go up, but it falls, then climbs, and guesses for new rows are wild, even for a row copied from training.

**What it should do.** `x` `(n, d)`, `y` `(n,)`, `x_new` `(m, d)`. The first guess, for every row, is

$$F_0(x) = \text{mean}(y)$$

Round $k$ makes a **stump** $h_k$: one column, one cut, two numbers. A row whose value in that column is **at or below** the cut gets the left number, else the right. The stump is fitted to what is still missing, $y_i - F_{k-1}(x_i)$. Then

$$F_k(x) = F_{k-1}(x) + \text{rate} \cdot h_k(x)$$

The error after round $k$ is the mean of $(y_i - F_k(x_i))^2$.

`best_stump` is correct and tested, leave it: it cuts halfway between neighbouring different values of a column and takes the smallest squared error; errors within `1e-6` of the smallest are equal, then the smallest column, then the smallest cut wins. If no column has two different values, every row goes left. `boost` has more than one fault.

**Return the training error after each round, and $F$ after the last round for every row of `x_new`.** Do not change the inputs.
