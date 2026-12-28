Bigger flats usually cost more rent. You have some flats of one colony: the size $x$ of each in square metres, and its rent $y$ in hundreds of rupees. You want one straight line that follows them:

$$\text{rent} = \text{slope} \cdot \text{size} + \text{intercept}$$

The **slope** says how much the rent grows for one more square metre. The **intercept** is where the line stands at size 0. The best line can be worked out from averages. Let $\bar{x}$ be the average size and $\bar{y}$ the average rent. Then

$$\text{slope} = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2}$$

$$\text{intercept} = \bar{y} - \text{slope} \cdot \bar{x}$$

Here $x_i$ and $y_i$ are the size and the rent of flat number $i$, and $\sum$ means: add this up over all flats.

**Write `rent_line(size, rent)`.** Both are 1-D arrays of whole numbers with the same length. Return the slope and the intercept. If all sizes are equal, the lower part of the fraction is 0; then the slope is `0` and the intercept is the average rent.

The program around your function reads the cases and prints the results.
