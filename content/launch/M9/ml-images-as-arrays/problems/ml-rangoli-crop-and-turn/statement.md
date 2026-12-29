Apply a list of editing steps to a photo, in order.

A photo is `(H, W, C)` (`C` is 1 or 3).

**Write `edit_photo(photo, steps)`.** `steps` is a list of tuples. Do them one after another, each on the previous result, and return the final photo.

- `("crop", top, left, h, w)`: keep the `h` × `w` box whose upper left pixel is at row `top`, column `left`, from 0, in the photo **as it is now**. The box always fits.
- `("mirror",)`: swap left and right.
- `("turn", k)`: turn by `k` quarter turns **clockwise**; negative `k` turns the other way. After one clockwise turn the top row is the right column. `k = 0` changes nothing.
- `("pad", p, v)`: add a frame `p` pixels wide on all sides, every number `v`.

If `steps` is empty, return the photo as it is. Do not change `photo`.
