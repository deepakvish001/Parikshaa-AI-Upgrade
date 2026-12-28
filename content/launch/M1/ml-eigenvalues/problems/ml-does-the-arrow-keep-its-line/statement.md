A tailor pins elastic cloth at one point and draws an arrow from the pin. Then the cloth is pulled. The pull is a table `A`: an arrow $v$ becomes the arrow $Av$, with

$$(Av)_i = \sum_{j=0}^{n-1} A_{ij} \cdot v_j$$

Most arrows turn. A few stay on their own line: they only get longer or shorter, or point the opposite way. For such an arrow there is one number $\lambda$ (say "lambda") with

$$Av = \lambda v$$

**Write `keeps_line(A, v)`.** `A` is an `n × n` integer array and `v` an integer array of length `n`. On cloth `n` is 2, but the question is the same for any `n`.

- If the arrow stays on its line, return `True` and the number $\lambda$. It may be negative, or 0 when the arrow shrinks to nothing.
- If not, return `False` and `0`.
- An arrow of zeros has no line, so the answer for it is `False` and `0`.

All numbers are whole. When an arrow leaves its line, no number $\lambda$ comes close: in some place $Av$ and $\lambda v$ differ by at least `0.0005`.

The program around your function reads the cases and prints the results.
