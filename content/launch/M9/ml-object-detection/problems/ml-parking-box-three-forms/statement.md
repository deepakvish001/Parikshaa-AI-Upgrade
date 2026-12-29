Convert boxes between three formats, clipping them to the image.

- `corners`: `x1, y1, x2, y2`, left, top, right, bottom edges
- `centre`: `cx, cy, w, h`, middle point, width, height
- `corner_size`: `x1, y1, w, h`, left and top edges, width, height

$x$ grows right, $y$ down.

$$c_x = x_1 + \frac{w}{2}, \quad c_y = y_1 + \frac{h}{2}, \quad w = x_2 - x_1, \quad h = y_2 - y_1$$

**Write `convert_boxes(boxes, have, want, width, height)`.** `boxes` is `(n, 4)` float in form `have`. For each box:

1. Find its four edges.
2. Clip `x1`, `x2` to 0 … `width` and `y1`, `y2` to 0 … `height`.
3. If the clipped box has `x2 - x1 <= 0` or `y2 - y1 <= 0`, it is **empty**: its row is four zeros.
4. Otherwise write the clipped box in form `want`.

Return the new `(n, 4)` array and a 1-D array of `n` flags, true for a non-empty box, in the same order. An input width or height may be negative; the steps then make the box empty. Do not change `boxes`.
