A model's numbers take 4 bytes each. To save memory we lay a **ruler with 256 marks** over them, and store for each number only the mark it is nearest to: a whole number from 0 to 255, which fits in one byte.

The ruler is made from the data. Let $\mathrm{lo}$ be the smallest value and $\mathrm{hi}$ the largest, but the ruler must always hold 0: if $\mathrm{lo}$ is above 0 use $\mathrm{lo} = 0$, and if $\mathrm{hi}$ is below 0 use $\mathrm{hi} = 0$.

$$\mathrm{scale} = \frac{\mathrm{hi} - \mathrm{lo}}{255}$$

$$\mathrm{zero} = \text{round}(-\mathrm{lo} / \mathrm{scale})$$

The **scale** is the gap between two marks. The **zero point**, called $\mathrm{zero}$ above, is the mark that means exactly 0. A value $x$ gets the code

$$\mathrm{code} = \text{round}(x / \mathrm{scale}) + \mathrm{zero}$$

and a code below 0 becomes 0, a code above 255 becomes 255. Reading a code back gives

$$\mathrm{back} = (\mathrm{code} - \mathrm{zero}) \cdot \mathrm{scale}$$

**Write `ruler_codes(x)`.** `x` is a 1-D float array. Return four things: the scale, the zero point, the array of codes and the array of values read back. If every value is 0, use scale 1 and zero point 0.

`round` goes to the nearest whole number, and an exact half goes to the even one, as `np.round` does. The tests hold no exact half, in the codes or in the zero point. Do not change `x`.
