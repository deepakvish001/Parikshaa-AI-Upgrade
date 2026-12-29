Colour photo ko uske channels ke weighted sum se grey banao.

Colour photo `(H, W, 3)` hai: red, green, blue 0 se 255. Grey photo `(H, W)` hai. Weights $w_r, w_g, w_b$ ke saath grey value hai

$$g = w_r \cdot R + w_g \cdot G + w_b \cdot B$$

**`grey_copy(photo, weights)` likho.** `photo` `uint8` array hai. `weights` red, green, blue order ka float array. `(H, W)` shape ka **float** array return karo:

- `photo` `(H, W, 3)` ho to har pixel ki grey value, bina round;
- `photo` `(H, W)` ho to wo pehle se grey hai: wahi numbers floats mein, weights use nahi.

`photo` ko mat badalna.
