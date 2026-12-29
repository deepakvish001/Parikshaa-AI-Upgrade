Clean a 0/1 mask with erosion and dilation using a given structuring **element**.

The element is a 0/1 table `h` × `w`; only its 1 cells matter. The **anchor** `(a, b)` (from 0) says where it sits and may itself be 0. Each step makes a new `H × W` mask, every pixel decided from the **old** one.

- **`E`, erosion.** With the anchor on pixel `(r, c)`, the new pixel is 1 only if **every** 1 cell of the element lies on a 1.
- **`D`, dilation.** Put the anchor on **every** 1 of the old mask and paint a 1 under each 1 cell of the element. A pixel is 1 if painted at least once.

Element cell `(i, j)` lies on pixel `(r + i - a, c + j - b)`.

**Border rule.** All pixels outside have the value `edge`, which is 0 or 1, on every side, before every step. With `edge = 1` erosion may rest on them, and in dilation they are stamped too and can paint inside.

`ED` is an opening (removes specks), `DE` a closing (fills holes).

**Write `clean_mask(mask, element, anchor, steps, edge)`.** `mask`, `element` are 0/1 integer arrays, `anchor` `(a, b)`, `steps` a string of `E` and `D` applied left to right. Return the final 0/1 mask `(H, W)`. Do not change the inputs.
