Repair `loss_and_pulls(X, M, U, V, lam)` so that its loss and gradients are right with missing ratings.

`n` students rate `m` dishes, not all. `X[i, j]` is a rating; `M[i, j]` is 1 where rated. Where it is 0, `X` holds junk. `U` is `(n, k)`, `V` is `(m, k)`, and the guess is $U_i \cdot V_j$. With $R$ the number of rated cells and $\lambda$ = `lam`:

$$F = \frac{1}{R} \sum_{i,j} M_{ij} \left(U_i \cdot V_j - X_{ij}\right)^2 + \lambda \left( \sum_{i,a} U_{ia}^2 + \sum_{j,a} V_{ja}^2 \right)$$

If nothing is rated, the first part is 0.

The starter returns loss, `GU` and `GV`, but:

- the loss is right whenever something is rated;
- with one dish that every student rated, both gradients are right;
- with two or more students and dishes, all rated, `GU` is right and `GV` wrong;
- with any cell unrated, both gradients are wrong;
- with nothing rated, it prints `nan`.

**Repair `loss_and_pulls(X, M, U, V, lam)`.** **Return $F$, $\partial F / \partial U$ of shape `(n, k)` and $\partial F / \partial V$ of shape `(m, k)`.** There can be more than one fault. Do not change the inputs.
