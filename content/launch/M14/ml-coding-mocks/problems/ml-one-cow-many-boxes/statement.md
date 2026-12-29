A camera draws many boxes on the same object. Keep one box per object (non-maximum suppression, per kind).

**Write `kept_boxes(boxes, scores, kinds, floor, limit, most)`.** `boxes` is a whole-number array `(n, 4)` with corners `x1 y1 x2 y2`; `scores` and `kinds` have `n` values; `limit` is a whole percent.

$$\text{overlap} = 100 \cdot \frac{\text{shared}}{\text{covered}}$$

`shared` is the area inside both boxes, `covered` the area inside at least one. Boxes that only touch or lie apart share area 0.

1. Throw away boxes with score **below** `floor`.
2. Go through the rest from highest score to lowest; equal scores: smaller index first.
3. Keep a box, unless its overlap with an already **kept** box of the **same kind** is **more than** `limit`. A box not kept removes nobody.
4. If more than `most` boxes are kept (all kinds together), only the first `most` stay.

**Return the indices (from 0) of the boxes that stay, in the order kept.** The list may be empty. Do not change the inputs.
