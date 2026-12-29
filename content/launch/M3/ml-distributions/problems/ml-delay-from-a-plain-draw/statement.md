Turn uniform draws into exponential delays, and give the CDF at some marks.

The delay $X \ge 0$ has

$$F(x) = 1 - e^{-x / \text{mean}}$$

for $x \ge 0$ and $F(x) = 0$ for $x < 0$; `mean` is the average delay in minutes ($e$ = 2.71828…). A **plain draw** $u$ (uniform on 0 to 1) stands for the delay $x \ge 0$ with $F(x) = u$.

**Write `late_minutes(draws, marks, mean)`.** `draws` and `marks` are 1-D float arrays, not always of equal length; `mean` is a number.

**Return two arrays:**

1. the delay for every draw, in minutes;
2. $F(x)$ for every mark $x$ (a mark may be negative).

Keep the order and do not change the inputs. The surrounding program reads the cases and prints the results.
