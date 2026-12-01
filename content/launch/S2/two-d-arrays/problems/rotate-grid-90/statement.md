Riya took a photo of the Republic Day parade on her phone, but she held the phone sideways. In the gallery, the photo lies on its side: what should be the top is on the left. To fix it, the photo must be **turned 90 degrees to the right** (clockwise).

A photo is a grid of pixels with `n` rows and `m` columns. The cell `g[r][c]` is the brightness of one pixel, from `0` (black) to `255` (white).

When you turn a photo to the right, its shape changes. A photo with `n` rows and `m` columns becomes a photo with **`m` rows and `n` columns**. The bottom-left pixel moves to the top-left corner, and the top-left pixel moves to the top-right corner.

**Print the photo after the turn.**

Write the function `rotateClockwise(g)`. It gets the grid `g` and returns a **new** grid with `m` rows and `n` columns. The program around it reads the input and prints the grid your function returns, one row per line.
