In a hostel mess, `n` students rate `m` dishes, but nobody rates them all. `X[i, j]` is the rating and `M[i, j]` is 1 where student $i$ rated dish $j$. Where `M[i, j]` is 0, the number in `X` is junk and means nothing.

Every student gets `k` numbers, a row of `U` with shape `(n, k)`, and every dish gets `k` numbers, a row of `V` with shape `(m, k)`. The guess for a rating is $U_i \cdot V_j$. With $R$ the number of rated cells and $\lambda$ the penalty `lam`, the loss is

$$F = \frac{1}{R} \sum_{i,j} M_{ij} \left(U_i \cdot V_j - X_{ij}\right)^2 + \lambda \left( \sum_{i,a} U_{ia}^2 + \sum_{j,a} V_{ja}^2 \right)$$

If nothing is rated, the first part is 0.

The starter holds a program that returns the loss and its slopes, `GU` for `U` and `GV` for `V`. It runs without an error when something is rated, but training with it goes nowhere. The team compared its slopes with a check by hand (move one number a little and look at the loss):

- the loss itself is right whenever something is rated;
- with one dish that every student rated, both slopes are right;
- with two or more students and two or more dishes, all rated, `GU` is right and `GV` is wrong;
- as soon as one cell is not rated, both slopes are wrong;
- when nothing is rated, the program prints `nan`.

**Repair `loss_and_pulls(X, M, U, V, lam)`** so that it returns three things: the number $F$, the array $\partial F / \partial U$ of shape `(n, k)` and the array $\partial F / \partial V$ of shape `(m, k)`. There can be more than one fault. Do not change the inputs.
