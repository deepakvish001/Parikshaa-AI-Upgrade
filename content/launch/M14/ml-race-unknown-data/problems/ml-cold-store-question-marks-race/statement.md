A cold store checks each lot of fruit with `d` readings before it goes in. A week later the owner knows whether the lot spoiled (`1`) or stayed fine (`0`). For new lots he wants the **chance** that they will spoil.

The sheets are full of question marks: in many columns a third of the readings or more are missing, and hardly any lot has a full row. A column may even be empty from top to bottom. The clerk says: "Sometimes the meter was busy. Sometimes I looked at the fruit and did not bother. Sometimes the reading looked odd and I left it out." Nobody knows which column is which.

The owner's nephew put each column's mean in place of its question marks and trained a sound model. The chances it gave were poor, and more data did not help.

**Write `spoil_chance(train, label, fresh)`.** `train` is an `(n, d)` float array with `nan` for a question mark, `label` holds `n` values 0 or 1, and `fresh` is an `(m, d)` array of the same kind. Return `m` chances from 0 to 1. Do not change the inputs.

A chance $p$ is first moved into $[0.001,\ 0.999]$. With the truth $y$ of each fresh lot, the loss of a case is, with the natural logarithm,

$$L = -\frac{1}{m} \sum_{i=1}^{m} \left( y_i \log p_i + (1 - y_i) \log (1 - p_i) \right)$$

**The bar: the mean of $L$ over the cases of a file is at most `0.38`.** Saying 0.5 for every lot costs about 0.69. Any method is allowed, and your output need not match the one shown. Every case is another store with its own columns and its own clerk.

The program around your function reads the cases and prints your chances.
