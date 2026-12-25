A pharmacy has `n` boxes. Box `i` has a label `w[i]` of small English letters. Different boxes may have the same label.

The **mix-up risk** of two boxes is the number of letters their labels share at the start, before the first difference. For `dolo` and `dox` it is `2`. For two equal labels it is the whole length.

The pharmacist will put exactly `m` boxes on the front tray. The risk of a tray is the sum of the mix-up risks over **all pairs** of boxes on it.

**For every `m` from `1` to `n`, find the smallest risk of a tray with `m` boxes.** Each `m` is answered on its own: the trays need not contain one another.

Write the function `trayCosts(w)` (in Python and C: `tray_costs`).
