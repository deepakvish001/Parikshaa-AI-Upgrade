Parking lot ke upar laga camera ek hi scooter ke aas paas kai box bana deta hai. Humein har gaadi ka ek mazboot box chahiye, aur jo gaadi sirf paas mein khadi hai uska nuksaan nahi hona chahiye.

Do boxes ka overlap $\text{IoU} = \frac{\text{common area}}{\text{area}_1 + \text{area}_2 - \text{common area}}$ hai. Is fraction ka neeche wala hissa 0 ho to IoU 0 hai.

Har class **alag se** chalti hai; alag class ke boxes ek doosre ke score ko nahi chhoote. Ek class ke andar ye tab tak dohrao jab tak koi box intezaar mein hai:

1. Intezaar wale boxes mein se **sabse bade current score** wala chuno (tie: sabse chhota index). Wo usi score ke saath tay ho gaya aur ab intezaar mein nahi hai.
2. Maan lo $o$ chune hue box ka kisi intezaar wale box ke saath IoU hai.
   - `mode` `"hard"` ho: intezaar wala box **hata do** jab $o$, `iou_line` se **bada** ho.
   - `mode` `"soft"` ho: uska score $\exp(-o^2 / \text{sigma})$ se multiply hota hai. Yahan koi box nahi hatta.

Bilkul ant mein jis tay box ka score `cut` se **kam** hai, wo bhi hat jaata hai.

**`thin_boxes(boxes, scores, labels, mode, iou_line, sigma, cut)` likho.** `boxes` ka shape `(n, 4)` hai, rows `x1, y1, x2, y2`; `scores` aur `labels` ka shape `(n,)` hai. `(n,)` shape ka array **input ke kram** mein return karo: jo box bacha uska final score, aur har hate hue box ke liye `0`. Inputs ko mat badalna.

Tests mein kareebi tie nahi hai: alag overlap se badle hue do scores, jab unmein se ek chuna jaata hai, kabhi `1e-9` ke andar nahi hote.
