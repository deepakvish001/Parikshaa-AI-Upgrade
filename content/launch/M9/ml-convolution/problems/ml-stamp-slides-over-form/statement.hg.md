Kernel ko image par slide karo, aur naapo ki kernel ko 180 degrees ghumane par result kitna alag aata hai.

Kernel border ke bahar kabhi nahi latakta. Image $X$ $(H \times W)$ aur kernel $K$ $(k_h \times k_w)$ ke liye, 0 se:

$$Y[r, c] = \sum_{i=0}^{k_h - 1} \sum_{j=0}^{k_w - 1} K[i, j] \cdot X[r + i, c + j]$$

$Y$ mein $H - k_h + 1$ rows aur $W - k_w + 1$ columns hain. Jaise, row `2 -1` image row `5 3` par $2 \cdot 5 + (-1) \cdot 3 = 7$ deti hai. Machine learning ise "convolution" kehta hai; maths pehle kernel ko 180 degrees ghumata hai.

**`slide_and_turn(image, kernel)` likho.** Dono 2-D integer arrays hain, rows pehle. Same shape ke do arrays return karo:

- `out`: kernel jaisa hai waisa lekar table $Y$;
- `gap`: `out` minus 180 degrees ghume kernel wali table.

Inputs ko mat badalna.
