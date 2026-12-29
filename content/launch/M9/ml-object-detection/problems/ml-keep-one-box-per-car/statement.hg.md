Ek hi gaadi ke aas paas ke duplicate boxes hatao, class by class.

$\text{IoU} = \frac{\text{common area}}{\text{area}_1 + \text{area}_2 - \text{common area}}$, neeche wala 0 ho to 0.

Har class **alag** chalti hai. Class ke andar, jab tak koi box wait kar raha hai:

1. **Sabse zyada abhi wale score** wala waiting box chuno (tie: sabse chhota index). Wo us score ke saath tay ho jaata hai.
2. $o$ uska kisi waiting box se IoU hai.
   - `mode` `"hard"`: $o$, `iou_line` se **zyada** ho to waiting box **drop**.
   - `mode` `"soft"`: uska score $\exp(-o^2 / \text{sigma})$ se multiply; yahan kuch drop nahi.

End mein `cut` se **neeche** score wala tay box bhi drop.

**`thin_boxes(boxes, scores, labels, mode, iou_line, sigma, cut)` likho.** `boxes` `(n, 4)` rows `x1, y1, x2, y2`; `scores`, `labels` `(n,)`. **Input order** mein `(n,)` return karo: har bache box ka final score, drop hue ka `0`. Inputs ko mat badalna.

Tests paas wale ties se bachte hain: alag overlaps se badle do scores, jab ek chuna jaata hai, kabhi `1e-9` ke andar nahi hote.
