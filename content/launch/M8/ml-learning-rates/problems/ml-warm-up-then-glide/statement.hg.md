Training ki shuruaat mein weights kachche hote hain, aur bada step unhe door phenk sakta hai. Isliye learning rate pehle seedhi line mein chadhta hai, phir aadhi wave ke saath dheere dheere neeche aata hai.

Steps 0 se gine jaate hain. Chadhai `warm` steps leti hai, aur `last` aakhri step ka number hai. `warm` se pehle ke step $s$ ke liye:

$$\text{rate}(s) = \text{base} \cdot \frac{s}{\text{warm}}$$

Step `warm` se step `last` tak, pehle dekho ki neeche ka kitna raasta $p$ poora hua, phir rate:

$$p = \frac{s - \text{warm}}{\text{last} - \text{warm}}$$

$$\text{rate}(s) = \text{floor} + (\text{base} - \text{floor}) \cdot \frac{1 + \cos(\pi p)}{2}$$

To step 0 par rate 0 hai, step `warm` par theek `base`, aur step `last` par theek `floor`. Agar `warm` 0 hai to chadhai nahi hai: step 0 par rate `base` hai. Step `last` ke baad rate **`floor` par hi rehta hai**.

**`glide_rates(base, floor, warm, last, steps)` likho.** `steps` 1-D integer array hai, kisi bhi kram mein. Utna hi lamba float array return karo jisme har pooche gaye step ka rate ho. Angle radians mein hai. `steps` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
