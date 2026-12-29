Find the straight line that best follows flat sizes (square metres) and rents (hundreds of rupees):

$$\text{rent} = \text{slope} \cdot \text{size} + \text{intercept}$$

The **slope** says how much the rent grows for one more square metre; the **intercept** is where the line stands at size 0. With $\bar{x}$ the average size and $\bar{y}$ the average rent:

$$\text{slope} = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2}$$

$$\text{intercept} = \bar{y} - \text{slope} \cdot \bar{x}$$

Here $x_i$ and $y_i$ are the size and rent of flat $i$, and $\sum$ means: add this up over all flats.

**Write `rent_line(size, rent)`.** Both are 1-D arrays of whole numbers of the same length. **Return the slope and the intercept.** If all sizes are equal, the lower part of the fraction is 0; then the slope is `0` and the intercept is the average rent.
