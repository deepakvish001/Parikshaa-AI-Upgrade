A photo is a table of small coloured dots called **pixels**. It has `H` rows (its height) and `W` columns (its width). Every pixel holds `C` whole numbers from 0 to 255, called **channels**:

- `C = 1`: a grey photo. 0 is black and 255 is white.
- `C = 3`: a colour photo. The numbers say how much red, green and blue light the pixel has.
- `C = 4`: colour and one more number, for how solid the pixel is.

In NumPy such a photo is an array of shape `(H, W, C)`: row first, then column, then channel. So `grid[2, 5]` is the pixel in row 2, column 5, and `grid[2, 5, 0]` is its red. All counting starts at 0.

An old camera at a village photo studio sends a photo as one long strip of numbers. It sends row 0 from left to right, then row 1, and so on. For each pixel it sends all its channels together before the next pixel. So a colour strip goes R, G, B, R, G, B, ...

**Write `strip_to_grid(strip, H, W)`.** `strip` is a 1-D `uint8` array (whole numbers from 0 to 255). Its length is $H \cdot W \cdot C$, but nobody tells you `C`: find it. Return two things:

1. `grid`, the photo as an array of shape `(H, W, C)`;
2. `means`, a 1-D float array of length `C`: the mean of each channel over all pixels.

$$\text{means}_k = \frac{1}{H \cdot W} \sum_{r} \sum_{c} \text{grid}_{r,c,k}$$

Here $r$ is the row, $c$ the column and $k$ the channel.

The program around your function reads the cases. It prints the shape of your `grid`, your `means`, and one pixel of your `grid`.
