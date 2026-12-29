Fill a box in each training photo and build its target label.

Photo $i$ has its own box: centre row $r$, centre column $c$, height $h$, width $w$. It holds rows from $r - \lfloor h/2 \rfloor$ up to, not including, $r - \lfloor h/2 \rfloor + h$; columns follow the same rule with $c$ and $w$. The part **outside the photo is cut off**.

Two modes:

- `swap`: box pixels come from the same places of the **partner** photo, as it was before any change. The label mixes two classes:

$$\text{target}_i = (1 - s_i) \cdot \text{onehot}(y_i) + s_i \cdot \text{onehot}(y_{\text{partner}})$$

  $y$ is a photo's class, $\text{onehot}$ a row of zeros with a 1 at the class, and $s_i$ the share of the photo's pixels that really came from the partner.
- `cover`: box pixels become `fill`. The target stays the photo's own one-hot row.

**Write `patch_photos(photos, labels, classes, partner, boxes, mode, fill)`.** `photos` is `(n, height, width)`, `labels` and `partner` `(n,)`, `boxes` `(n, 4)` with columns $r, c, h, w$. Return the new photos, shaped like `photos`, and the targets, `(n, classes)`. Do not change the inputs.
