**Repair the classes `PhotoFrame` and `SquareFrame`**, so that any frame can be made in a new size and always comes out as ordered.

The interface `Frame` is given. Sizes are in centimetres:

- `width()` and `height()`.
- `price()`: the price in rupees.
- `withWidth(w)`: returns a frame that is `w` wide and **as high as this one**.
- `withHeight(h)`: returns a frame that is `h` high and **as wide as this one**.

No frame ever changes: after `withWidth` the old frame still has its old size and price.

The two classes:

- `PhotoFrame(width, height)` costs `3` rupees for each centimetre of its border, plus `20` for the cutting. The border is `2 * (width + height)`. Its new sizes are always `PhotoFrame`s, also when both sides are equal.
- `SquareFrame(side)` costs `3` rupees for each centimetre of its border and nothing for the cutting. If the asked size is equal to `side`, the new frame is again a `SquareFrame`. Otherwise it is a `PhotoFrame`.

Your part holds the old code: `SquareFrame` is a child of `PhotoFrame` and moves both sides together. Now the program fits frames to photos. It asks for a width, then for a height, and prints `broken` when the frame is not that size.

In Python the methods are `with_width` and `with_height`.
