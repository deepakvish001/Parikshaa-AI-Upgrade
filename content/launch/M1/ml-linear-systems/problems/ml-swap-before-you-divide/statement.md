Solve a square system of linear equations, where some entries are zero or tiny.

There are `n` inks and `n` sensors. One drop of ink $j$ changes sensor $i$ by $A_{ij}$, and sensor $i$ must read $b_i$:

$$\sum_{j=0}^{n-1} A_{ij} \cdot x_j = b_i$$

**Write `ink_amounts(A, b)`.** `A` is an `n × n` float array and `b` a 1-D float array of length `n`.

**Return the 1-D array `x`.** Entries may be negative or fractions.

- Exactly one answer exists in every test.
- Some numbers in `A` are zero and some as tiny as `1e-20`.
- With a sensible order of steps, ordinary floats give the answer with many digits to spare.

A ready NumPy solver is allowed and passes here. Still, build the steps yourself once: the next problems need them. Do not change the inputs. The surrounding program reads the cases and prints the results.
