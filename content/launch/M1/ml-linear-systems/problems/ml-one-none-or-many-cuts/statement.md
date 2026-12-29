Given `m` linear clues about `n` positions, say whether they have one solution, none or many.

Each position may be positive or negative. Clue $i$ says

$$\sum_{j=0}^{n-1} A_{ij} \cdot x_j = b_i$$

where $x_j$ is position $j$ and all numbers in the clue are whole. Clues may repeat or contradict each other.

**Write `read_the_slip(A, b)`.** `A` is an `m × n` integer array and `b` a 1-D integer array of length `m`.

**Return a pair:**

- `("one", x)` when exactly one set of positions fits every clue; `x` is a 1-D float array of length `n`;
- `("none", None)` when no set fits every clue;
- `("many", f)` when more than one set fits. `f` is the number of positions you may choose freely; after that all others are fixed.

Positions may be fractions. A clue can have only zeros on the left side. `m` may be smaller than, equal to or larger than `n`. Ready NumPy calls are allowed. Do not change the inputs.

With floats, treat a value of size at most `0.0000001` as 0. If you always divide by the largest number available, no test comes near this line.
