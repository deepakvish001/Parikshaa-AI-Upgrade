Return each child's true average of two papers, whose marks are stored as `uint8`.

The **dtype** of an array says what kind of box holds each number. A `uint8` box holds only whole numbers from 0 to 255. A result that does not fit gives no error: it starts again from 0, so 256 becomes 0, 257 becomes 1, and so on.

Each paper is out of 200. For marks 180 and 100 the true total is 280, but a `uint8` box shows 24, because $280 - 256 = 24$.

$$\text{average} = \frac{\text{first} + \text{second}}{2}$$

**Write `average_marks(first, second)`.** Both are 1-D arrays of dtype `uint8` with the same length.

**Return an array with the true average of every child.** Halves count: 71 and 80 give `75.5`. Do not change the inputs.

The surrounding program reads the cases and prints the results.
