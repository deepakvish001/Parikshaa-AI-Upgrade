`B` advisers guess the yield of a field from its `d` numbers. All use the same rule and differ only in their caution $\lambda_b$. Trained on rows $X$, $y$, an adviser finds the $\beta$ with the smallest

$$\|y - X\beta\|^2 + \lambda_b \|\beta\|^2$$

and answers $x^\top \beta$ for a field $x$ (no constant is added). We want one mix of their answers. An adviser must not be judged on fields of a village it learned from, so this is the plan:

1. **Fair guesses.** For every village `v` and every adviser `b`: train on all rows **outside** `v` and guess the rows of `v`. This fills a table $P$ of shape `(n, B)`.
2. **Weights.** Find the $w$ with the smallest $\|y - Pw\|^2 + \mu \|w\|^2$ among all $w$ with $w_b \ge 0$ and $\sum_b w_b = 1$. As $\mu > 0$, there is exactly one.
3. **Final answers.** Train each adviser once more, on **all** rows, and mix their guesses for the new fields with $w$.

Step 1 taken word by word can mean thousands of trainings, with up to 150 numbers a field. It has to be done with far less work, and still be exact.

**Write `blend_advisers(X, y, village, lams, mu, new_X)`.** `village` holds whole numbers from 0 to `K - 1`, in any order; every village has at least one row and `K` is at least 2. Return three 1-D arrays:

- for each adviser the root of the mean squared error of its fair guesses, over all `n` rows;
- the weights $w$;
- the final answers for the rows of `new_X`.

Do not change the inputs.
