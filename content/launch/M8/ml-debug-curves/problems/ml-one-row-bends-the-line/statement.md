A hostel mess guesses how many kilos of food will be thrown away after a dinner. Some rows of the training table were typed in wrongly. A tool should tell, for **every** training row, what would happen to the error on the validation dinners if that row had never been there.

The model has $d$ weights $w$ and a bias $b$. On a set of rows it is the one pair that makes this smallest:

$$\sum_{i} (x_i \cdot w + b - y_i)^2 + \lambda \|w\|^2$$

Here $x_i$ is a row of features, $y_i$ its kilos and $\lambda > 0$ the penalty `lam`. The bias carries **no** penalty. The validation loss is the mean of $(x \cdot w + b - y)^2$ over the validation rows. Let $E$ be the validation loss of the model fitted on all $n$ rows, and $E_{-i}$ that of the model fitted on the other $n - 1$ rows with the same $\lambda$.

**`row_effects(X, y, Xv, yv, lam)` should** return three things:

- `loss`: the number $E$;
- `worst`: the row number, from 0, whose removal gives the **lowest** $E_{-i}$, even if that is above $E$. All rows whose $E_{-i}$ is at most `0.000001` above the lowest count as tied; among them the smallest row number wins;
- `effects`: all $n$ numbers $E_{-i} - E$ in row order.

`X` has shape `(n, d)` and `Xv` has shape `(m, d)`. The effects are the **exact** changes that a new fit would show, not estimates. There are too many rows for reading the whole table again and fitting afresh for each. Do not change the inputs.

**What people see.** `loss` is right. For an ordinary dinner in a big table, the effect is close to what a new fit gives. For a dinner unlike all others, say a feast with 600 plates, the tool reports far too little, and now and then even the wrong sign. In small tables most effects are off, and sometimes the wrong row is blamed.

The program runs. **Find what is wrong and repair `row_effects`.**
