A carpenter marks `n` cuts on a long beam. Each cut has a position, measured from a chalk line: positive to the right, negative to the left. The positions are lost, but a slip with `m` clues is left. Clue $i$ says

$$\sum_{j=0}^{n-1} A_{ij} \cdot x_j = b_i$$

where $x_j$ is the position of cut $j$ and all numbers of the clue are whole numbers. The slip may repeat itself, and it may contradict itself.

**Write `read_the_slip(A, b)`.** `A` is an `m × n` integer array and `b` is a 1-D integer array of length `m`. Return a pair:

- `("one", x)` when exactly one set of positions fits every clue; `x` is a 1-D float array of length `n`;
- `("none", None)` when no set of positions fits every clue;
- `("many", f)` when more than one set fits. Here `f` is the number of cuts whose position you may choose freely; after that all the others are fixed.

Positions may be fractions. A clue can have only zeros on the left side. `m` may be smaller than, equal to or larger than `n`. Ready NumPy calls are allowed. Do not change the inputs.

If you calculate with floats, treat a value of size at most `0.0000001` as 0. If you always pick the largest number available as divisor, no test comes near this line.
