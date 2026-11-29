Ananya helps her mother at their block-print shop in Jaipur. Every design is a grid with `n` rows and `m` columns, and each cell holds a **colour number**.

A dupatta is printed from both ends, so Ananya needs two new views of the **same original design**:

1. **Upside down**: the rows in the opposite order. The last row of the design comes first and the first row comes last. Inside each row, the colours stay in the same order.
2. **Mirrored left to right**: every row read from right to left. The rows stay in their places.

**Print the design upside down, and then the original design mirrored left to right.**

Write two functions:

- `flipUpsideDown(g)` returns a new grid with the rows of `g` from the last to the first;
- `mirrorLeftRight(g)` returns a new grid where each row of `g` is reversed.

Both functions get the original design `g`, and neither should change it. The program around them reads the input and prints first the grid from `flipUpsideDown`, then the grid from `mirrorLeftRight`.

A design with 1 row looks the same upside down, and a design with 1 column looks the same in the mirror. Print them anyway.
