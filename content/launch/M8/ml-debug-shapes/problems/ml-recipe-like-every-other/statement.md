**Find the bug** in a function that finds, for every text vector, the most similar **other** one.

**`closest_recipe(X)` should** work like this. `X` has shape `(n, d)`, one row per text. The likeness of rows $a$ and $b$ is their cosine

$$\cos(a, b) = \frac{x_a \cdot x_b}{\|x_a\| \, \|x_b\|}$$

where $x_a \cdot x_b$ is the sum of the products of their numbers and $\|x\|$ is the length of a row, the square root of the sum of its squares. A row of zeros has cosine 0 with every row. Every cosine is **rounded to 9 decimals** before anything is compared.

For each row $a$ find the row $b \ne a$ with the largest rounded cosine; on a tie the smallest number. Return two arrays of length `n`: the chosen row numbers, counted from 0, and the rounded cosines.

**What is seen.** When all rows have the same length, every answer is right. Otherwise some "cosines" come out above 1, $a$ is not as like $b$ as $b$ is like $a$, and short rows win too often. No shape is ever wrong.

**Find what is wrong and repair `closest_recipe(X)`.** Do not change `X`. The rest of the program is right.
