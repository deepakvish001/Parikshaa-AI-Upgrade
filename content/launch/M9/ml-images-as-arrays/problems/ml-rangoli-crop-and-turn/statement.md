Before a Diwali contest, every rangoli photo is cut, mirrored, turned and framed. The order matters: cutting first and turning later is not the same as turning first.

A photo is an array of shape `(H, W, C)`: `H` rows from top to bottom, `W` columns from left to right, and `C` numbers for each pixel (1 for grey, 3 for colour). The numbers of one pixel always stay together.

**Write `edit_photo(photo, steps)`.** `steps` is a list of tuples. Do them one after the other, each on the result of the one before, and return the final photo. There are four kinds of step:

- `("crop", top, left, h, w)`: keep only the box of `h` rows and `w` columns whose upper left pixel is at row `top`, column `left`. Counting starts at 0, in the photo **as it is now**. The box always fits.
- `("mirror",)`: swap left and right, as in a mirror on the wall. The first column becomes the last.
- `("turn", k)`: turn the photo by `k` quarter turns **clockwise**. If `k` is negative, turn the other way. After one clockwise turn the top row is the right column. `k = 0` changes nothing.
- `("pad", p, v)`: add a frame `p` pixels wide on all four sides. Every number in the frame is `v`.

If `steps` is empty, return the photo as it is. Do not change the input `photo`.

The program around your function reads the cases and prints the final photos.
