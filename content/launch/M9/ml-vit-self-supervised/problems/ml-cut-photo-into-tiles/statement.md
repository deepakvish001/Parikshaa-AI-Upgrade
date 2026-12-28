A drone photo of a field has to be read by a model that only takes a **list of rows**. So the photo is cut into tiles, and every tile is laid out flat as one row of numbers. Such a row is called a **token**.

The photo has shape `(H, W, C)`: `H` pixel rows, `W` pixel columns, `C` channels (colours). A tile is `ph` pixels high and `pw` pixels wide. `H` is a multiple of `ph` and `W` is a multiple of `pw`, so nothing is left over. The number of tokens and the length of each one are

$$N = \frac{H}{ph} \cdot \frac{W}{pw}, \qquad L = ph \cdot pw \cdot C$$

The order is fixed:

- **Tiles:** the top row of tiles from left to right, then the next row of tiles.
- **Inside a tile:** pixel row by pixel row from the top, each from left to right, and for each pixel all its `C` channels together.

**Write two functions.**

- `cut_tiles(photo, ph, pw)` takes an array of shape `(H, W, C)` and returns the tokens, shape `(N, L)`.
- `join_tiles(tokens, H, W, ph, pw)` goes back: it takes an array of shape `(N, L)` and returns the photo, shape `(H, W, C)`. Find `C` from the shape of `tokens`.

Tiles need not be square, and neither is the photo. The program around your functions calls one of them for every case and prints the result.
