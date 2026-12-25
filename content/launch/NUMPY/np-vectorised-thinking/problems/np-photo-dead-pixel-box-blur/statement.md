A photo studio scanned old pictures. A picture is a grid of grey values `0` to `255`. Spots the scanner could not read are **dead pixels**, marked `-1`.

To soften the picture, **every** pixel, dead ones too, gets a new value: look at the square of pixels at most `k` rows and `k` columns away, keep only those inside the picture and not dead, and take their average **rounded down**. If none is left, the new value is `-1`. All new values come from the old picture.

**Write `soften(img, k)`.** Return an integer array of the same shape. `k` can be large, so work with whole arrays and do not let the time grow with `k`.
