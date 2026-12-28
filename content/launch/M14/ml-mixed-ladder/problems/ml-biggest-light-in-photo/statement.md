On Diwali night a drone takes a dark photo of a village ground. The photo is a table of brightness values from 0 to 255. Clay lamps show up as small bright patches, and the camera adds dim noise everywhere.

- A pixel is **lit** when its brightness is **at least** `level`.
- Two lit pixels belong to the same lamp when they **touch at a side or at a corner**, directly or through a chain of other lit pixels.
- The edge of the photo is an edge: the last column does not touch the first one.

**Write `count_lamps(photo, level)`.** `photo` is a 2-D integer array with `rows` rows and `cols` columns. Return four numbers:

1. how many lamps there are;
2. how many pixels the biggest lamp has;
3. and 4. the row and the column of its **bright centre**.

Rows and columns are counted from 0. The bright centre pulls towards the brighter pixels. With $v_p$ the brightness of pixel $p$, the sum runs over the pixels of that lamp:

$$\text{row} = \frac{\sum_p v_p \cdot \text{row}_p}{\sum_p v_p}, \quad \text{column} = \frac{\sum_p v_p \cdot \text{col}_p}{\sum_p v_p}$$

If several lamps have the most pixels, take the one whose first pixel comes earliest when the photo is read like a page: row by row, each from left to right. If nothing is lit, return `0, 0, -1, -1`. Do not change the photo.
