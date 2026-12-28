Kabhi kabhi ek batch bahut bada gradient deta hai, aur ek step ghanton ki training bigaad deta hai. Do tarah ki rok chalti hai. Model ke gradients `grads` naam ki list mein arrays ban kar aate hain, har layer ka ek, alag alag shapes ke.

**Har number ko roko.** Har number $g$, $-\text{wall}$ aur $\text{wall}$ ke beech ki sabse paas wali value ban jaata hai. To wall 2 ho to 7 ban jaata hai 2, -7 ban jaata hai -2, aur 1 waisa hi 1 rehta hai.

**Lambai ko roko.** **Saare** arrays ke saare numbers ko ek lambe vector ki tarah padho. Uski lambai hai

$$\text{norm} = \sqrt{\sum g^2}$$

Agar norm `limit` se bada hai, to har number ko $\text{limit} / \text{norm}$ se multiply karo, saare arrays ke liye wahi factor. Warna har number jaisa hai waisa rahe. Norm mein kuch joda nahi jaata.

In dono mein se ek rok gradient ki disha mod sakti hai. Pehli rok ke liye ise naapo: $g$ saare purane numbers hain aur $h$ wall ke baad ke numbers, dono ek lambe vector ki tarah,

$$\cos = \frac{\sum g \cdot h}{\|g\| \cdot \|h\|}$$

Cosine 1 ka matlab hai wahi disha. Agar saare gradients zero hain, to niyam se cosine 1 hai, aur dono results zeros hain.

**`cap_both_ways(grads, wall, limit)` likho.** Teen cheezein return karo: wall ke baad ki list, lambai ki rok ke baad ki list, aur cosine. Dono lists mein naye float arrays hon, wahi shapes, wahi kram. `grads` ke arrays **badalne nahi chahiye**.

Function ke aas paas ka program cases padhta hai, shapes aur inputs jaanchta hai, aur result print karta hai.
