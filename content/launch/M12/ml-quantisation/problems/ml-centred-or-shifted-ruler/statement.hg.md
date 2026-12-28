Numbers ko `b` bits mein store kar sakte hain agar ruler ka sirf sabse paas wala nishaan rakha jaaye. Do ruler aam hain.

**Beech wala (centred) ruler** mein 0 beech mein hota hai aur dono taraf barabar nishaan hote hain. $\mathrm{top} = 2^{b-1} - 1$ ke saath:

$$\mathrm{scale} = \frac{\max |x|}{\mathrm{top}}$$

$$\mathrm{back} = \mathrm{scale} \cdot \text{round}(x / \mathrm{scale})$$

**Khiska hua (shifted) ruler** $\mathrm{lo}$ se $\mathrm{hi}$ tak chalta hai, jahan $\mathrm{lo}$ 0 aur sabse chhoti value mein se chhota hai, aur $\mathrm{hi}$ 0 aur sabse badi value mein se bada hai. Isme poore $2^b$ nishaan hain, aur 0 ek whole number wale nishaan par baithta hai, jise $\mathrm{zero}$ kehte hain:

$$\mathrm{scale} = \frac{\mathrm{hi} - \mathrm{lo}}{2^b - 1}$$

$$\mathrm{zero} = \text{round}(-\mathrm{lo} / \mathrm{scale})$$

$$\mathrm{code} = \text{round}(x / \mathrm{scale}) + \mathrm{zero}$$

Code ko 0 se $2^b - 1$ tak clip kiya jaata hai, aur $\mathrm{back} = (\mathrm{code} - \mathrm{zero}) \cdot \mathrm{scale}$.

Ruler ka error saari values par $(x - \mathrm{back})^2$ ka **mean** hai.

**`two_rulers(x, b)` likho.** `x` 1-D float array hai. Centred ruler ka error, shifted ruler ka error aur ek word return karo: `centred` agar uska error doosre error plus `1e-12` se zyada nahi hai, warna `shifted`. Yaani tie par `centred` jeetta hai, jisse hisaab karna aasaan hai. Agar saari values 0 hain, to dono errors 0 hain.

`round` theek aadhe ko even number par bhejta hai, jaise `np.round` karta hai. Tests mein $-\mathrm{lo} / \mathrm{scale}$ kabhi theek aadha nahi hota. `x` ko mat badalna.
