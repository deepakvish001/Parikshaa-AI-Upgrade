Turn a flat strip of pixel numbers back into an image and find each channel's mean.

A photo is an array `(H, W, C)`: row, column, channel. A pixel's `C` numbers are whole, from 0 to 255, and called channels:

- `C = 1`: grey (0 black, 255 white);
- `C = 3`: colour (red, green, blue);
- `C = 4`: colour and one more number, how solid the pixel is.

 `grid[2, 5]` is the pixel in row 2, column 5, and `grid[2, 5, 0]` its red. Counting starts at 0.

The strip sends row 0 from left to right, then row 1, and so on. All channels of a pixel come together, so a colour strip goes R, G, B, R, G, B, ...

**Write `strip_to_grid(strip, H, W)`.** `strip` is a 1-D `uint8` array of length $H \cdot W \cdot C$; you have to find `C`. Return:

1. `grid`, the photo, `(H, W, C)`;
2. `means`, a 1-D float array of length `C`: the mean of each channel over all pixels,

$$\text{means}_k = \frac{1}{H \cdot W} \sum_{r} \sum_{c} \text{grid}_{r,c,k}$$
