Do lists ke har box pair ke liye IoU aur GIoU nikaalo.

Box `x1, y1, x2, y2` hai (`x1 <= x2`, `y1 <= y2`), area $(x_2 - x_1) \cdot (y_2 - y_1)$. Pair ke liye:

- $I$: dono ke andar ka area, na milen to 0;
- $U$: dono areas ka sum minus $I$;
- $E$: dono ko pakadne wale sabse chhote seedhe box ka area.

$$\text{IoU} = \frac{I}{U}, \quad \quad \text{GIoU} = \text{IoU} - \frac{E - U}{E}$$

$U = 0$ ho to IoU 0. $E = 0$ ho to GIoU, IoU ke barabar.

**`overlap_tables(a, b)` likho.** `a` `(n, 4)`, `b` `(m, 4)` float arrays hain. Do `(n, m)` arrays return karo, pehle IoU phir GIoU; row `i`, column `j` `a` ka box `i` aur `b` ka box `j` hai. Box ka area 0 ho sakta hai. Inputs ko mat badalna.
