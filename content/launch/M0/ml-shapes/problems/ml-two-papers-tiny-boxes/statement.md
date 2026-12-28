A school wrote two papers, each out of 200 marks. To save memory, the marks are kept in arrays of dtype `uint8`.

The **dtype** of an array says what kind of box holds each number. A `uint8` box is tiny: it can hold only the whole numbers from 0 to 255. If a result does not fit in the box, NumPy gives no error. It starts again from 0: 256 becomes 0, 257 becomes 1, and so on.

One child has 180 and 100 marks. The true total is 280, but a `uint8` box would show 24, because $280 - 256 = 24$.

The average of a child's two papers is

$$\text{average} = \frac{\text{first} + \text{second}}{2}$$

**Write `average_marks(first, second)`.** Both are 1-D arrays of dtype `uint8` with the same length. Return an array with the true average of every child. Halves count: 71 and 80 give `75.5`. Do not change the inputs.

The program around your function reads the cases and prints the results.
