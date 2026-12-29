**Write the function `cutStrip(text, way, a, b)`** that returns a piece of `text`, with `a` as the start and `b` as the end. Positions start at `0`, and the piece from `start` to `end` holds `start` but not `end`. `way` is one of:

- `"back"`: a negative number counts from the end, so `-1` is the last position. If the start is not before the end, the piece is empty.
- `"swap"`: a negative number means `0`. If the start is after the end, the two numbers change places.

In both ways, a number beyond the length means the length. A number further back than the start means `0`. JavaScript strings have a method for each way.

The program around your function prints every piece inside square brackets.
