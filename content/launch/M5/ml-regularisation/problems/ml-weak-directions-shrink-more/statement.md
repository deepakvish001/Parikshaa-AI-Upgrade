A canteen guesses tomorrow's plates from many readings of the weather. Some readings say nearly the same thing, so in some **directions** the data hardly varies. A penalty hits those weak directions hardest. The cook wants to see this for a long list of penalties at once.

For a penalty $\lambda$ the ridge weights $w_\lambda$ make this the smallest (no intercept, use the data as it is):

$$\|y - Xw\|^2 + \lambda \|w\|^2$$

Here $X$ holds the readings, one row a day, $y$ holds the plates of each day, and $\|v\|^2$ is the sum of the squares of $v$.

Let $s_1, \dots, s_k$ be the singular values of $X$, where $k = \min(n, d)$; a value may be 0. Direction $i$ keeps this **share** of its plain least squares fit:

$$f_i = \frac{s_i^2}{s_i^2 + \lambda}$$

**Write `shrink_report(X, y, lams)`.** `X` has shape `(n, d)`, `y` has shape `(n,)`, `lams` has shape `(m,)` and every penalty in it is at least 1. Return an array of shape `(m, 4)`. The row of a penalty holds, in this order:

1. the smallest share among the $k$ directions;
2. the **effective number of weights**, the sum of all $k$ shares;
3. the squared error $\|y - Xw_\lambda\|^2$ (a sum, not a mean);
4. the squared size of the weights $\|w_\lambda\|^2$.

Keep the order of `lams`. Do not change the inputs. There can be thousands of penalties, so do not solve the problem from the start for each one.

The program around your function reads the cases and prints the results.
