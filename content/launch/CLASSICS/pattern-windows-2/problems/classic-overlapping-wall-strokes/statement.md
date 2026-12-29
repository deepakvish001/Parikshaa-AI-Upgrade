Cut a painted wall into the fewest pieces, each with its colour sum. There are `n` strokes, and stroke `i` covers the wall from point `start` up to point `end` with colour number `colour`. All colour numbers are **different**.

Where strokes overlap, their colours mix, shown by the **sum** of the colour numbers.

**Describe the painted wall with as few pieces as possible.** A piece is `(left, right, sum)`: every point from `left` to `right` carries the same set of strokes, and `sum` is the total of their colour numbers. A new piece **must** start wherever any stroke starts or ends, even if the sum stays the same. Unpainted parts are not listed. Pieces go from left to right.

A stroke covers `[start, end)`: two strokes that only touch at a point do not mix.

Write the function `paintPieces(strokes)` (in Python and C: `paint_pieces`) that returns the pieces.
