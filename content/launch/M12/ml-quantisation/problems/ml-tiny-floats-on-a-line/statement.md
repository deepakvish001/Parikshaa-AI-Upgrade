Store ordinary numbers `x` as the **nearest** number of a tiny float format.

A tiny float has 1 sign bit, then `E` exponent bits, then `M` fraction bits. Read as whole numbers these parts are `s`, `e` and `f`. With $\mathrm{bias} = 2^{E-1} - 1$ the size of the number is

- for $e \ge 1$: $(1 + \frac{f}{2^M}) \cdot 2^{e - \mathrm{bias}}$
- for $e = 0$: $\frac{f}{2^M} \cdot 2^{1 - \mathrm{bias}}$

and it is negative when `s` is 1. The second line gives 0 and the smallest numbers, evenly spaced. This format has **no infinity and no "not a number"**: the largest `e` holds ordinary numbers too.

The **code** of the number is all its bits read as one whole number:

$$\mathrm{code} = s \cdot 2^{E+M} + e \cdot 2^M + f$$

Rules for storing:

- if two numbers of the format are equally near, take the one whose code is even;
- a size above the largest number of the format becomes that largest number, with the sign of `x`;
- the sign bit is 1 exactly when `x < 0`, even if the stored number is 0.

**Write `to_tiny(x, E, M)`.** `x` is a 1-D float array. Return two arrays of the same length: the stored numbers and their codes, as whole numbers. Do not change `x`.
