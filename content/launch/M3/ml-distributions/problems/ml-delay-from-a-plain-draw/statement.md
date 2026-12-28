A station wants to act out many days of a late train on a computer. In its model the delay $X$ is never below 0 minutes, small delays are common and long ones are rare. For a mark $x \ge 0$ the chance that the delay is at most $x$ minutes is

$$F(x) = 1 - e^{-x / \text{mean}}$$

Here $e$ is 2.71828… and `mean` is the average delay in minutes. For $x < 0$ the chance is $F(x) = 0$.

The computer can only make **plain draws**: numbers spread evenly from 0 to 1. The station uses this rule: a draw $u$ stands for the delay $x \ge 0$ with $F(x) = u$.

**Write `late_minutes(draws, marks, mean)`.** `draws` and `marks` are 1-D float arrays, not always of the same length, and `mean` is a number. Return two arrays:

1. for every draw, the delay it stands for, in minutes;
2. for every mark $x$, the chance $F(x)$. A mark may be negative (the train came early).

Keep the order of the inputs and do not change them. The program around your function reads the cases and prints the results.
