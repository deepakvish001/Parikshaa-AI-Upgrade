For a long list of ridge penalties, report how much each one shrinks the fit, without solving from the start each time.

For penalty $\lambda$ the ridge weights $w_\lambda$ make this smallest (no intercept):

$$\|y - Xw\|^2 + \lambda \|w\|^2$$

$X$ holds one row a day, $y$ the targets, $\|v\|^2$ is the sum of squares. Let $s_1, \dots, s_k$ be the singular values of $X$, $k = \min(n, d)$; a value may be 0. Direction $i$ keeps this **share** of its plain least squares fit:

$$f_i = \frac{s_i^2}{s_i^2 + \lambda}$$

**Write `shrink_report(X, y, lams)`.** `X` has shape `(n, d)`, `y` shape `(n,)`, `lams` shape `(m,)`, every penalty at least 1. **Return an array of shape `(m, 4)`**, the row of a penalty holding:

1. the smallest share among the $k$ directions;
2. the **effective number of weights**, the sum of all $k$ shares;
3. the squared error $\|y - Xw_\lambda\|^2$ (a sum, not a mean);
4. the squared size $\|w_\lambda\|^2$.

Keep the order of `lams`. Do not change the inputs. There can be thousands of penalties.
