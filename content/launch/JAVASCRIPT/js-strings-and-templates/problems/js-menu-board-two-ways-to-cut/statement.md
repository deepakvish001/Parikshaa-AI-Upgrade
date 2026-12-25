The mess menu runs on a light strip as one long `text`. Two staff members ask for a piece of it by two numbers `a` and `b`, and each counts in his own way. Positions start at `0`, and the piece from `start` to `end` holds `start` but not `end`.

- `"back"` (the cook): a negative number counts from the end, so `-1` is the last position. If the start is not before the end, the piece is empty.
- `"swap"` (the manager): a negative number means `0`. If the start is after the end, the two numbers change places.

In both ways, a number beyond the length means the length. A number further back than the start means `0`.

**Write the function `cutStrip(text, way, a, b)`** that returns the piece, with `a` as the start and `b` as the end. JavaScript strings have a method for each way.

The program around your function prints every piece inside square brackets.
