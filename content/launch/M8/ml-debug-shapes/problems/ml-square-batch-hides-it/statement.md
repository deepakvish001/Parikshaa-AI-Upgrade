A lab turns every recipe text into a row of `d` whole numbers. For each recipe the app shows "you may also like": the most similar **other** recipe. A cook reports that one tiny chutney recipe is suggested nearly everywhere.

**What `closest_recipe` is meant to do.** `X` has shape `(n, d)`, one recipe a row. The likeness of recipes $a$ and $b$ is their cosine

$$\cos(a, b) = \frac{x_a \cdot x_b}{\|x_a\| \, \|x_b\|}$$

where $x_a \cdot x_b$ is the sum of the products of their numbers and $\|x\|$ is the length of a row, the square root of the sum of its squares. A row of zeros has cosine 0 with every row. Every cosine is **rounded to 9 decimals** before anything is compared.

For each recipe $a$ find the recipe $b \ne a$ with the largest rounded cosine; if several are equal, the one with the smallest number. Return two arrays of length `n`: the numbers of the chosen recipes, counted from 0, and the rounded cosines.

**What is seen.** When all rows have the same length, every answer is right. In other cases some "cosines" come out above 1, recipe $a$ is not as like $b$ as $b$ is like $a$, and short rows win too often. No shape is ever wrong.

The program runs. **Find what is wrong and repair `closest_recipe(X)`.** Do not change `X`. The rest of the program is right.
