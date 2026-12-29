Count the connected bright patches in a dark photo and locate the biggest one.

**Write `count_lamps(photo, level)`.** `photo` is a 2-D integer array (`rows` by `cols`) of brightness 0 to 255. A pixel is **lit** when its brightness is **at least** `level`. Lit pixels that **touch at a side or a corner**, directly or by a chain, are one lamp. The photo edge is a real edge: no wrap-around.

**Return four numbers:**

1. the number of lamps;
2. the pixel count of the biggest lamp;
3. and 4. the row and column of its **bright centre** (from 0).

With $v_p$ the brightness of pixel $p$, summed over that lamp's pixels:

$$\text{row} = \frac{\sum_p v_p \cdot \text{row}_p}{\sum_p v_p}, \quad \text{column} = \frac{\sum_p v_p \cdot \text{col}_p}{\sum_p v_p}$$

If several lamps have the most pixels, take the one whose first pixel comes earliest reading row by row, left to right. If nothing is lit, return `0, 0, -1, -1`. Do not change the photo.
