Nikaalo ki har pixel par grey kitni zor se aur kis direction mein badalta hai.

`img` **`uint8`** array `(H, W)` hai, row 0 upar. Har pixel ke aas paas do 3 × 3 tables rakhi jaati hain; milte numbers multiply karke jode jaate hain, tables ghumaye bina:

- `gx` (left se right) ki rows `-1 0 1`, `-2 0 2`, `-1 0 1`;
- `gy` (upar se neeche) ki rows `-1 -2 -1`, `0 0 0`, `1 2 1`.

Image ke bahar wale pixel ka grey andar ke **sabse paas wale pixel** jaisa hai, to results bhi `(H, W)` hain.

$$\text{strength} = \sqrt{g_x^2 + g_y^2}$$

Direction arrow $(g_x, g_y)$ ka angle degrees mein hai, kam se kam 0 aur 360 se kam: right chamkeela 0, **neeche** 90, left 180, upar 270. Strength 0 ho to direction 0.

**`box_borders(img)` likho.** `(strength, direction)`, `(H, W)` shape ke do float arrays, return karo. `img` ko mat badalna.
