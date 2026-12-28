**Interviewer:** "This program guesses the evening power use of a housing colony. It starts from one flat guess and mends it round by round, and it prints the error on its own training rows after every round. That error should never go up. In my runs it falls for some rounds, and then it climbs and climbs. The guesses for new rows are wild too, even for a row copied from the training rows. Please repair it."

This is what the program should do. The first guess is the mean of all targets, for every row:

$$F_0(x) = \text{mean}(y)$$

In each round $k$ a **stump** $h_k$ is made: one column, one cut, and two numbers. A row whose value in that column is **at or below** the cut gets the left number, any other row gets the right number. The stump is fitted to what is still missing, $y_i - F_{k-1}(x_i)$. Then the guess moves by a part of it:

$$F_k(x) = F_{k-1}(x) + \text{rate} \cdot h_k(x)$$

The training error after round $k$ is the mean of $(y_i - F_k(x_i))^2$.

**Repair `boost(x, y, x_new, rounds, rate)`.** The shapes are `(n, d)`, `(n,)` and `(m, d)`. Return the training error after each round, and $F$ after the last round for every row of `x_new`. Do not change the inputs.

The starter holds the whole broken program. "`best_stump` is right, I tested it alone, so leave it as it is. In `boost` there is more than one fault."

For the record, `best_stump` cuts halfway between two neighbouring different values of a column and takes the cut with the smallest squared error. Cuts whose squared errors differ by at most `1e-6` from the smallest count as equal: then the smallest column wins, then the smallest cut. If no column has two different values, every row goes left.
