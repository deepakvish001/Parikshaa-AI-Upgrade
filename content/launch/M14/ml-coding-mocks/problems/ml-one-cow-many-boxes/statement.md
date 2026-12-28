**Interviewer:** "A street camera draws a box around everything it sees: cows, autos, buses. For one cow it often draws four boxes, nearly on top of each other. I want one box for each thing."

Each box has corners `x1 y1 x2 y2`, a **score** (how sure the camera is) and a **kind** (a whole number). For two boxes let `shared` be the area inside both and `covered` the area inside at least one of them. Their overlap in percent is

$$\text{overlap} = 100 \cdot \frac{\text{shared}}{\text{covered}}$$

Boxes that only touch, or lie apart, share the area 0. Work like this:

1. Throw away every box whose score is **below** `floor`.
2. Go through the others from the highest score to the lowest. With equal scores the smaller index comes first.
3. Keep a box, unless its overlap with a box of the **same kind** that was already **kept** is **more than** `limit`. A box that was not kept removes nobody.
4. If more than `most` boxes are kept, all kinds together, only the first `most` of them stay.

**Write `kept_boxes(boxes, scores, kinds, floor, limit, most)`.** `boxes` is a whole-number array of shape `(n, 4)`, `scores` and `kinds` have `n` values, `limit` is a whole number of percent. Return the indices (counted from 0) of the boxes that stay, in the order in which they were kept. The list may be empty. Do not change the inputs.
