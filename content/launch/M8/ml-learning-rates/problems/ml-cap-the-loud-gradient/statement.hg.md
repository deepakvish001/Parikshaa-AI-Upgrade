Gradient arrays ki list ko do tareekon se clip karo, aur naapo ki pehla tareeka gradient ko kitna ghumata hai.

Gradients `grads` naam ki arrays ki list mein aate hain, har layer ki ek, alag shapes ke saath.

**Har number clip karo.** Har number $g$, $-\text{wall}$ aur $\text{wall}$ ke beech ki sabse paas wali value par jaata hai. To wall 2 ke saath 7 badal kar 2 ho jaata hai, -7 badal kar -2, aur 1 waisa hi rehta hai.

**Length clip karo.** **Saari** arrays ke saare numbers ko ek lamba vector maano, jiski length hai

$$\text{norm} = \sqrt{\sum g^2}$$

Norm `limit` se bada ho to har number ko $\text{limit} / \text{norm}$ se multiply karo, saari arrays ke liye same factor. Warna numbers waise hi rehte hain. Norm mein kuch nahi jodte.

**Ghumaav.** $g$ saare purane numbers aur $h$ value se clip hone ke baad ke numbers, har ek lamba vector:

$$\cos = \frac{\sum g \cdot h}{\|g\| \cdot \|h\|}$$

Cosine 1 matlab same direction. Saare gradients zero hon to rule se cosine 1 hai, aur dono results zeros.

**`cap_both_ways(grads, wall, limit)` likho.** Return karo: value se clip ke baad ki list, length se clip ke baad ki list, aur cosine. Dono lists mein same shapes wale naye float arrays same order mein hon. `grads` ke arrays **nahi badalne** chahiye.
