A camera over a parking lot draws a box around every car. Different programs write the same box in different ways:

- `corners`: `x1, y1, x2, y2`, the left, top, right and bottom edges
- `centre`: `cx, cy, w, h`, the middle point, then the width and the height
- `corner_size`: `x1, y1, w, h`, the left and top edges, then the width and the height

Here $x$ grows to the right and $y$ grows downward. The middle is half a width from the left edge:

$$c_x = x_1 + \frac{w}{2}, \quad c_y = y_1 + \frac{h}{2}, \quad w = x_2 - x_1, \quad h = y_2 - y_1$$

**Write `convert_boxes(boxes, have, want, width, height)`.** `boxes` is an `(n, 4)` float array written in the form `have`. For each box:

1. Find its four edges.
2. Clip them to the image: move `x1` and `x2` into the range from 0 to `width`, and `y1` and `y2` into the range from 0 to `height`.
3. If the clipped box has `x2 - x1 <= 0` or `y2 - y1 <= 0`, it is **empty**: its row in the answer is four zeros.
4. Otherwise write the clipped box in the form `want`.

Return two things: the new `(n, 4)` array, and a 1-D array of `n` flags, true for a box that is not empty. Keep the order of the boxes. A width or height in the input may be negative; the same steps then make the box empty. Do not change `boxes`.

The program around your function reads the cases and prints the results.
