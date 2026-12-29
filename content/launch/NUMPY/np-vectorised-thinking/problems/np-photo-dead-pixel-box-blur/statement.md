**Write `soften(img, k)`.** `img` is a grid of grey values `0` to `255`, with `-1` for **dead pixels**. Return an integer array of the same shape with the new values.

**Every** pixel, dead ones too, gets the average, **rounded down**, of the pixels at most `k` rows and `k` columns away that are inside the picture and not dead. If none is left, the new value is `-1`. All new values come from the old picture.

`k` can be large, so work with whole arrays and do not let the time grow with `k`.
