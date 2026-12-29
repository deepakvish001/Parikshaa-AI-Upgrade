Cut an image into patches, each a flat row (**token**), and join them back.

The photo is `(H, W, C)`; a tile is `ph` × `pw` pixels, and `H`, `W` are multiples of them.

$$N = \frac{H}{ph} \cdot \frac{W}{pw}, \qquad L = ph \cdot pw \cdot C$$

Order:

- **Tiles:** top row of tiles left to right, then the next.
- **Inside a tile:** pixel rows from the top, each left to right, all `C` channels of a pixel together.

**Write two functions.**

- `cut_tiles(photo, ph, pw)` takes `(H, W, C)` and returns tokens `(N, L)`.
- `join_tiles(tokens, H, W, ph, pw)` takes `(N, L)` and returns the photo `(H, W, C)`; find `C` from the shape of `tokens`.

Tiles and photo need not be square.
