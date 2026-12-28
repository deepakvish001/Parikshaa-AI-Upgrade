A photo printer mixes `n` inks and has `n` light sensors that check the print. One drop of ink $j$ raises the reading of sensor $i$ by $A_{ij}$ (a negative number lowers it). For a good print, sensor $i$ must read $b_i$.

Find the drops $x_j$ so that every sensor reads right:

$$\sum_{j=0}^{n-1} A_{ij} \cdot x_j = b_i$$

**Write `ink_amounts(A, b)`.** `A` is an `n × n` float array and `b` is a 1-D float array of length `n`. Return the 1-D array `x`. Drops may be negative or fractions: a negative number means a weaker mix.

Exactly one answer exists in every test. Some numbers in `A` are zero and some are as tiny as `1e-20`: a sensor that hardly sees an ink. The answer itself is steady: when the steps are taken in a sensible order, ordinary floats give it with many digits to spare.

A ready solver from NumPy is allowed and passes here. Still, build the steps yourself once: the next problems need them. Do not change the inputs.

The program around your function reads the cases and prints the results.
