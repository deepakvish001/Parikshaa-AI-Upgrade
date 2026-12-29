Build several **views** of each photo, score each with a linear model and average the chances.

One view of a `height` by `width` photo is made in this order:

1. Pad `pad` rows and columns of zeros on all four sides.
2. Cut a `height` by `width` window whose top left pixel is row `top`, column `left` of the **padded** photo, from 0.
3. If `flip` is 1, mirror the window left to right.

Every photo has `views` triples `top, left, flip`.

The view's pixels, row after row, make one row $v$. Class $k$ has weights $w_k$ and bias $b_k$:

$$s_k = w_k \cdot v + b_k, \qquad p_k = \frac{\exp(s_k)}{\sum_j \exp(s_j)}$$

A photo's answer is the plain **average of the chances** $p_k$ over its views. Scores may be in the thousands and above.

**Write `photo_views(photos, pad, starts, flips, weights, bias)`.** `photos` is `(n, height, width)`, `starts` `(n, views, 2)` with `top` and `left`, `flips` `(n, views)`, `weights` `(classes, height * width)`, `bias` `(classes,)`. Return all views, `(n, views, height, width)`, and the averaged chances, `(n, classes)`. Do not change the inputs.
