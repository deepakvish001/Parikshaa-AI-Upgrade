A weather club has a notebook of old days: a few measurements a day and one label, the kind of evening that followed. For new days it has only the measurements. Attention can guess the label with no training at all: the new row is the **query**, the old rows are the **keys**, and their labels are the **values**.

For a new row $x$ and old rows $r_1, \dots, r_n$ with labels $y_1, \dots, y_n$, the vote for class $c$ is

$$\text{vote}_c = \sum_{i:\ y_i = c} w_i \qquad w_i = \frac{\exp(-\|x - r_i\|^2 / T)}{\sum_{j=1}^{n} \exp(-\|x - r_j\|^2 / T)}$$

and the guess is the class with the largest vote. $T > 0$ is the **temperature**: small, and only the nearest row speaks; large, and all rows speak alike.

Three things to know about the notebook:

- The columns are in different units: one may run from 4 to 6 and another from 1000 to 3000. A column may also hold the same number in every row.
- About one label in five was copied wrongly in the longer notebooks.
- Nobody tells you `T`. The best one differs from notebook to notebook.

**Write `guess(rows, labels, classes, new_rows)`.** `rows` is a float array of shape `(n, d)`, `labels` an integer array of shape `(n,)` with values from `0` to `classes - 1`, and `new_rows` a float array of shape `(m, d)`. Return `m` whole numbers, the guessed classes. Do not change the inputs.

You may prepare the columns and choose `T` as you like. **The bar:** at least 85 percent of the guesses must be right in every test. The right classes of the new rows are not in the input.

The program around your function reads the notebook and prints the guesses.
