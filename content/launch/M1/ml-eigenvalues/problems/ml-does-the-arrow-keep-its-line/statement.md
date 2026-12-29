Say whether $v$ stays on its own line when multiplied by `A`, and give the factor.

$$(Av)_i = \sum_{j=0}^{n-1} A_{ij} \cdot v_j$$

A vector (arrow) stays on its line if there is one number $\lambda$ with

$$Av = \lambda v$$

**Write `keeps_line(A, v)`.** `A` is an `n × n` integer array and `v` an integer array of length `n`. The samples use `n` = 2, but the question is the same for any `n`.

- If $v$ stays on its line, **return `True` and $\lambda$**. It may be negative, or 0 when the arrow shrinks to nothing.
- If not, **return `False` and `0`**.
- A vector of zeros has no line: the answer is `False` and `0`.

All numbers are whole. When an arrow leaves its line, no $\lambda$ comes close: in some place $Av$ and $\lambda v$ differ by at least `0.0005`.

The surrounding program reads the cases and prints the results.
