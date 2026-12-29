Reflect every column of a table with the one mirror that turns the first column into $(\alpha, 0, \dots, 0)$.

A mirror is given by an arrow $v$ standing straight out of its face. It sends an arrow $w$ to

$$w' = w - 2 \cdot \frac{v \cdot w}{v \cdot v} \, v$$

where $v \cdot w$ is the dot product. A mirror never changes a length.

Two numbers $\alpha$ have the right length. Take the one that:

- has the **opposite** sign to the first number of the first column;
- is **negative** if that first number is 0.

**Write `mirror_table(table)`.** `table` is an `(m, n)` float array.

**Return the new `(m, n)` table with every column mirrored.** If the first column is all zeros, no mirror is needed: return the same numbers. Do not change the input; the program then prints `the inputs were changed`.

With `m = 20000` an `m` by `m` table does not fit in memory.
