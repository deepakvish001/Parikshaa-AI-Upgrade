Numbers can be stored in `b` bits by keeping only the nearest mark of a ruler. There are two usual rulers.

**The centred ruler** has 0 in its middle and the same number of marks on both sides. With $\mathrm{top} = 2^{b-1} - 1$:

$$\mathrm{scale} = \frac{\max |x|}{\mathrm{top}}$$

$$\mathrm{back} = \mathrm{scale} \cdot \text{round}(x / \mathrm{scale})$$

**The shifted ruler** runs from $\mathrm{lo}$ to $\mathrm{hi}$, where $\mathrm{lo}$ is the smaller of 0 and the smallest value, and $\mathrm{hi}$ is the larger of 0 and the largest value. It has all $2^b$ marks, and 0 sits on a whole-number mark, called $\mathrm{zero}$:

$$\mathrm{scale} = \frac{\mathrm{hi} - \mathrm{lo}}{2^b - 1}$$

$$\mathrm{zero} = \text{round}(-\mathrm{lo} / \mathrm{scale})$$

$$\mathrm{code} = \text{round}(x / \mathrm{scale}) + \mathrm{zero}$$

The code is clipped to the range from 0 to $2^b - 1$, and $\mathrm{back} = (\mathrm{code} - \mathrm{zero}) \cdot \mathrm{scale}$.

The error of a ruler is the **mean of** $(x - \mathrm{back})^2$ over all values.

**Write `two_rulers(x, b)`.** `x` is a 1-D float array. Return the error of the centred ruler, the error of the shifted ruler, and a word: `centred` if its error is at most the other error plus `1e-12`, else `shifted`. So a tie goes to `centred`, which is simpler to compute with. If all values are 0, both errors are 0.

`round` sends an exact half to the even number, as `np.round` does. In the tests $-\mathrm{lo} / \mathrm{scale}$ is never an exact half. Do not change `x`.
