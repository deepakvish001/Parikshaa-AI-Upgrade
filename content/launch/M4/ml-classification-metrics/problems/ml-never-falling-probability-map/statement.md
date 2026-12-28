A cooperative bank in Surat has an old fraud model. It gives each transfer raw **points**, and more points do mean more danger, but 600 points is not a chance of anything. The bank wants a table that turns points into a chance of fraud.

It has $n$ old transfers. Transfer $i$ has points $x_i$, a weight $w_i$ (how many equal transfers the row stands for) and $y_i$, which is 1 for fraud and 0 for honest. The table gives a chance $g(x)$ to every value of the points in the data, under two rules:

- rows with equal points get the same chance;
- $g$ **never falls** when the points grow.

Among all such tables take the one with the smallest weighted Brier score. There is exactly one.

$$B = \frac{\sum_i w_i \, (g(x_i) - y_i)^2}{\sum_i w_i}$$

A new transfer with points $q$ gets the chance of the **largest points value in the data that is at most** $q$. If $q$ is below all of them, it gets the chance of the smallest points value.

**Write `never_falling_map(points, fraud, weight, queries)`.** All four are 1-D integer arrays, and the rows are in no special order. Return three things: the smallest $B$, how many **different** chances the table holds, and the array of chances for `queries`, in their order. Do not change the inputs. One case can have 40,000 old transfers, and nearly as many different points values.

The program around your function reads the cases and prints the results.
