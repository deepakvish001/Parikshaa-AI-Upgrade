Numbers ko **256 nishaan wale ruler** se 8 bits me quantise karo: har number 4 bytes leta hai, iske badle sabse paas wala nishaan rakho, 0 se 255 tak ka whole number, jo ek byte me aata hai.

$\mathrm{lo}$ sabse chhoti value aur $\mathrm{hi}$ sabse badi ho, par ruler me 0 hamesha hona chahiye: $\mathrm{lo}$ 0 se upar ho to $\mathrm{lo} = 0$, aur $\mathrm{hi}$ 0 se neeche ho to $\mathrm{hi} = 0$.

$$\mathrm{scale} = \frac{\mathrm{hi} - \mathrm{lo}}{255}$$

$$\mathrm{zero} = \text{round}(-\mathrm{lo} / \mathrm{scale})$$

**Scale** do nishaanon ke beech ka gap hai. **Zero point** $\mathrm{zero}$ wo nishaan hai jiska matlab theek 0 hai. Value $x$ ka code hai

$$\mathrm{code} = \text{round}(x / \mathrm{scale}) + \mathrm{zero}$$

0 se neeche ka code 0, 255 se upar ka 255 banta hai. Code wapas padhne par

$$\mathrm{back} = (\mathrm{code} - \mathrm{zero}) \cdot \mathrm{scale}$$

**`ruler_codes(x)` likho.** `x` 1-D float array hai. Chaar cheezein return karo: scale, zero point, codes ka array aur wapas padhi values ka array. Har value 0 ho to scale 1 aur zero point 0 lo.

`round` sabse paas wale whole number par jaata hai, aur exact half even wale par, jaise `np.round`. Tests me codes ya zero point me koi exact half nahi. `x` ko mat badalna.
