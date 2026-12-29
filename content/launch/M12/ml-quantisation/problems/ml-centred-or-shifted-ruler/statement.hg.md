Numbers ko `b` bits me **centred** (symmetric) aur **shifted** (asymmetric) ruler se rakhne ka error compare karo.

**Centred ruler** ke beech me 0 hai aur dono taraf barabar nishaan. $\mathrm{top} = 2^{b-1} - 1$ ke saath:

$$\mathrm{scale} = \frac{\max |x|}{\mathrm{top}}$$

$$\mathrm{back} = \mathrm{scale} \cdot \text{round}(x / \mathrm{scale})$$

**Shifted ruler** $\mathrm{lo}$ se $\mathrm{hi}$ tak chalta hai, jahan $\mathrm{lo}$ 0 aur sabse chhoti value me chhota hai, aur $\mathrm{hi}$ 0 aur sabse badi me bada. Isme saare $2^b$ nishaan hain, aur 0 ek whole-number nishaan $\mathrm{zero}$ par baithta hai:

$$\mathrm{scale} = \frac{\mathrm{hi} - \mathrm{lo}}{2^b - 1}$$

$$\mathrm{zero} = \text{round}(-\mathrm{lo} / \mathrm{scale})$$

$$\mathrm{code} = \text{round}(x / \mathrm{scale}) + \mathrm{zero}$$

Code 0 se $2^b - 1$ me clip hota hai, aur $\mathrm{back} = (\mathrm{code} - \mathrm{zero}) \cdot \mathrm{scale}$.

Ruler ka error saari values par $(x - \mathrm{back})^2$ ka **mean** hai.

**`two_rulers(x, b)` likho.** `x` 1-D float array hai. Centred ruler ka error, shifted ruler ka error, aur ek word return karo: `centred` agar uska error doosre error plus `1e-12` se zyada nahi, warna `shifted`. Yaani tie `centred` ko. Saari values 0 hon to dono errors 0.

`round` exact half ko even number par bhejta hai, jaise `np.round`. Tests me $-\mathrm{lo} / \mathrm{scale}$ kabhi exact half nahi. `x` ko mat badalna.
