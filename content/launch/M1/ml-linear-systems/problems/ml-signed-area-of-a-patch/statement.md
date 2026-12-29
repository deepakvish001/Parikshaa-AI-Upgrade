Return the sign of $\det A$ and the natural log of its size.

With two arrows $(a, b)$ and $(c, d)$ the **signed area** is

$$\det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = a d - b c$$

It is positive for a left turn from the first arrow to the second, negative for a right turn, 0 when both lie on one line. With `n` arrows of `n` numbers each, this gives a signed volume:

- if numbers stand only on and above the diagonal, it is the product of the diagonal;
- swapping two rows flips the sign;
- taking a multiple of one row off another changes nothing.

For large `n` the number does not fit in a float.

**Write `patch_size(A)`.** `A` is an `n × n` float array, one arrow per row.

**Return two numbers: the sign (`1`, `-1` or `0`) and $\ln |\det A|$.** For a flat patch, whose volume is 0, return `0` and `0.0`. Ready NumPy calls are allowed, but the flat patches stay your job. Do not change the input.

Rounding can turn a true 0 into something like `1e-15`. So treat a number you would divide by as 0 when its size is at most $10^{-9}$ times the largest size in `A`. If you always divide by the largest number available, no test comes near this line.
