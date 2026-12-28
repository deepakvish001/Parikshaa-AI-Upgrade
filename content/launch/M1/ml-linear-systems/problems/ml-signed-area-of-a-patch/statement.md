A tailor cuts a four-sided patch. Two arrows from one corner give its two edges: $(a, b)$ and $(c, d)$. Its **signed area** is

$$\det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = a d - b c$$

It is positive when the second arrow is a left turn from the first, negative when it is a right turn, and 0 when both lie on one line. With `n` arrows of `n` numbers each, the same idea gives a signed volume. Three facts fix it:

- a table with numbers only on and above the diagonal has the product of its diagonal as signed volume;
- when two rows change places, the sign flips;
- when a multiple of one row is taken off another row, nothing changes.

For large `n` this number does not fit into a float, so we ask for its sign and the natural log of its size.

**Write `patch_size(A)`.** `A` is an `n × n` float array, one arrow in each row. Return two numbers: the sign (`1`, `-1` or `0`) and $\ln |\det A|$. For a flat patch, whose signed volume is 0, return `0` and `0.0`. Ready NumPy calls are allowed, but the flat patches stay your job. Do not change the input.

Rounding can turn a true 0 into something like `1e-15`. So treat a number you would divide by as 0 when its size is at most $10^{-9}$ times the largest size in `A`. If you always pick the largest number available as divisor, no test comes near this line.
