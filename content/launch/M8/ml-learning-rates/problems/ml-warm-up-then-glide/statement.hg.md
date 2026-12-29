Linear warm-up ke baad cosine decay wala learning rate schedule nikaalo.

Steps 0 se gine jaate hain. Chadhai `warm` steps ki hai aur `last` aakhri step number hai. `warm` se pehle wale step $s$ ke liye:

$$\text{rate}(s) = \text{base} \cdot \frac{s}{\text{warm}}$$

Step `warm` se `last` tak:

$$p = \frac{s - \text{warm}}{\text{last} - \text{warm}}$$

$$\text{rate}(s) = \text{floor} + (\text{base} - \text{floor}) \cdot \frac{1 + \cos(\pi p)}{2}$$

To step 0 ka rate 0, step `warm` par theek `base`, aur step `last` par theek `floor`. `warm` 0 ho to chadhai nahi: step 0 ka rate `base` hai. `last` ke baad rate **`floor` par hi rehta hai**.

**`glide_rates(base, floor, warm, last, steps)` likho.** `steps` kisi bhi order ka 1-D integer array hai. Same length ka float array return karo jisme har maange step ka rate ho. Angle radians mein hai. `steps` ko mat badalna.
