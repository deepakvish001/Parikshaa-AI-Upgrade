A sweet shop trains a small model to name the sweet in a grey photo. To stop it from staring at one corner, every training photo gets a **box** that is filled with something else.

Photo $i$ has its own box: centre row $r$, centre column $c$, height $h$ and width $w$. The box holds the rows from $r - \lfloor h/2 \rfloor$ up to, but not including, $r - \lfloor h/2 \rfloor + h$. The columns follow the same rule with $c$ and $w$. Whatever part of the box lies **outside the photo is cut off**.

There are two modes:

- `swap`: the pixels inside the box come from the same places of the **partner** photo, as it was before any change. The label becomes a mix of two classes:

$$\text{target}_i = (1 - s_i) \cdot \text{onehot}(y_i) + s_i \cdot \text{onehot}(y_{\text{partner}})$$

  Here $y$ is a photo's class, $\text{onehot}$ is a row of zeros with a 1 at the class, and $s_i$ is the share of the photo's pixels that really came from the partner.
- `cover`: the pixels inside the box become `fill`. The target stays the plain one-hot row of the photo's own class.

**Write `patch_photos(photos, labels, classes, partner, boxes, mode, fill)`.** `photos` has shape `(n, height, width)`, `labels` and `partner` have shape `(n,)`, and `boxes` has shape `(n, 4)` with the columns $r, c, h, w$. Return the new photos, of the same shape as `photos`, and the targets, of shape `(n, classes)`. Do not change the inputs.
