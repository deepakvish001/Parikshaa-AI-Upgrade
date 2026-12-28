A fruit market sorts mangoes from grey photos, but the camera never sits quite still. The same mango, moved a little or seen in a mirror, should get the same answer. So the model looks at several **views** of each photo.

One view is made from a photo of `height` by `width` pixels in this order:

1. Put a border of `pad` rows and columns of zeros on all four sides.
2. Cut out a window of the old size, `height` by `width`. Its top left pixel is row `top`, column `left` of the **padded** photo, counted from 0.
3. If `flip` is 1, turn the window around left to right.

Every photo has its own `views` triples `top, left, flip`.

A linear model then scores each view. The view's pixels, row after row, make one long row $v$. Class $k$ has the weights $w_k$ and the bias $b_k$, and

$$s_k = w_k \cdot v + b_k, \qquad p_k = \frac{\exp(s_k)}{\sum_j \exp(s_j)}$$

The answer for a photo is the plain **average of the chances** $p_k$ over its views. Scores may be in the thousands and above.

**Write `photo_views(photos, pad, starts, flips, weights, bias)`.** The shapes are: `photos` `(n, height, width)`, `starts` `(n, views, 2)` with `top` and `left`, `flips` `(n, views)`, `weights` `(classes, height * width)` and `bias` `(classes,)`. Return all views, shape `(n, views, height, width)`, and the averaged chances, shape `(n, classes)`. Do not change the inputs.
