Detector ko kai IoU lines par har class ke average precision (AP) aur unke mean se score karo.

`truths` `(T, 7)`: rows `photo, class, hard, x1, y1, x2, y2`; `hard` 1 matlab usse koi na haare na jeete. `found` `(D, 6)`: rows `photo, class, x1, y1, x2, y2`; `scores` `(D,)`. IoU common area divide union area hai.

**Marking**, har class aur IoU line ke liye: saari photos ke us class ke found boxes sabse zyada score se neeche lo (tie: chhota index). Har ek ke liye usi class aur photo ke true boxes dekho jinka IoU line se **kam se kam** ho:

- kuch hard nahi aur abhi nahi liye gaye hon to sabse bade IoU wala lo (tie: chhota index): **right**;
- warna kuch hard hon to box **skip** (kahin nahi gina jaata; hard box kabhi use nahi ho jaata);
- warna **wrong**.

**Curve.** $G$ = class ke non-hard true boxes. Har non-skipped box ke baad precision = right / (right + wrong), recall = right / $G$. $q(r)$ kam se kam $r$ recall wale kisi step ka sabse bada precision hai, warna 0.

**AP:**

- `mode` `"area"`: $r$ 0 se 1 tak $q$ ke neeche ka area.
- `mode` `"grid"`: 101 values $r = 0, \frac{1}{100}, \frac{2}{100}, \dots, 1$ par $q(r)$ ka mean; theek barabar recall gina jaata hai, to whole numbers compare karo: $100 \cdot \text{right} \ge j \cdot G$.

**`camera_map(truths, found, scores, classes, lines, mode)` likho.** `table` `(classes, L)` return karo, har class ka AP `L` lines par ($G$ 0 wali class ki poori row `-1`), aur `mean`, baaki rows ki entries ka mean (koi na ho to 0). Inputs ko mat badalna.
