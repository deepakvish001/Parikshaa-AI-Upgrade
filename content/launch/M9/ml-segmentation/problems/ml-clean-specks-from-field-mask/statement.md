A model marks wheat pixels with 1 and all others with 0. Its mask has lonely specks and tiny holes. Both are cleaned by moving a small pattern over the mask, called the **element**: a table of 0 and 1 with `h` rows and `w` columns. Only its 1 cells matter. One cell of the table, the **anchor** `(a, b)` (row, column, counted from 0), says where the element sits. The anchor cell itself may be a 0.

There are two steps. Both make a new mask of the same size `H × W`, and every pixel is decided from the **old** mask.

- **`E`, erosion.** Put the anchor on pixel `(r, c)`. The new pixel is 1 only if **every** 1 cell of the element lies on a 1 of the old mask.
- **`D`, dilation.** Put the anchor on **every** 1 of the old mask, one after the other, and paint a 1 under each 1 cell of the element. A new pixel is 1 if it was painted at least once.

So element cell `(i, j)` lies on pixel `(r + i - a, c + j - b)`.

**Border rule.** All pixels outside the mask have the value `edge`, which is 0 or 1, on every side and before every step. With `edge = 1` the outside pixels are 1s for both steps: erosion may rest on them, and in dilation they are stamped too and can paint inside.

`ED` is called an opening and removes specks. `DE` is called a closing and fills small holes.

**Write `clean_mask(mask, element, anchor, steps, edge)`.** `mask` and `element` are integer arrays of 0 and 1, `anchor` is the pair `(a, b)`, and `steps` is a string of the letters `E` and `D`, done from left to right. Return the final mask as an array of 0 and 1 of shape `(H, W)`. Do not change the inputs.
