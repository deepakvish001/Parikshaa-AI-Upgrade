Flat ke size (square metres) aur rent (sau rupayon mein) ke saath sabse achhi chalne wali seedhi line nikaalo:

$$\text{rent} = \text{slope} \cdot \text{size} + \text{intercept}$$

**Slope** batata hai ek aur square metre par rent kitna badhta hai; **intercept** size 0 par line ki jagah hai. $\bar{x}$ average size aur $\bar{y}$ average rent ho to:

$$\text{slope} = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2}$$

$$\text{intercept} = \bar{y} - \text{slope} \cdot \bar{x}$$

$x_i$ aur $y_i$ flat $i$ ka size aur rent hain, aur $\sum$ matlab saare flats par jodo.

**`rent_line(size, rent)` likho.** Dono barabar lambai ke poore numbers ke 1-D arrays hain. **Slope aur intercept return karo.** Saare sizes barabar hon to fraction ka neeche wala hissa 0 hai; tab slope `0` aur intercept average rent hai.
