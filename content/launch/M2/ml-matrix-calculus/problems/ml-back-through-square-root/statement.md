Given weights on the Cholesky factor of `A`, return the weighted sum and its symmetric gradient with respect to `A`.

$A$ is symmetric positive definite, `(n, n)`, with

$$A = L L^\top$$

where $L$ is lower triangular (0 above the diagonal) with positive diagonal (exactly one such $L$). The value is

$$f(A) = \sum_{i \ge j} W_{ij} \, L_{ij}$$

Only cells of `W` on and below the diagonal count; ignore those above.

$A$ must stay symmetric, so it moves only by symmetric $D$. The slope is the one **symmetric** $S$ with

$$f(A + \epsilon D) = f(A) + \epsilon \sum_{i,j} S_{ij} D_{ij} + (\text{terms with } \epsilon^2 \text{ and higher})$$

for every symmetric $D$. The sum is over all `n * n` cells, so an off-diagonal cell and its mirror each carry half of their common effect.

**Write `value_and_slope(A, W)`.** **Return the number $f(A)$ and the float array $S$ of shape `(n, n)`.** Do not change the inputs.

`n` goes up to 200: there are 20100 ways to nudge $A$, so recomputing $L$ for each is too slow. NumPy is available, SciPy is not.
