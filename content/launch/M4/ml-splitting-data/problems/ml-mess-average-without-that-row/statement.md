Guess the rice of each dinner by **the average of the other dinners of the same mess**, and compare this honest error with the too-kind one.

For dinner $i$ in mess $g$, with rice $y_i$, the guess is

$$\hat{y}_i = \text{average of } y_j \text{ over all } j \neq i \text{ in mess } g$$

If a mess has only one dinner, the guess is `fallback`.

Let $\bar{y}_g$ be the average of **all** dinners of mess $g$, with dinner $i$ inside. Over all `n` dinners:

$$\text{honest} = \frac{1}{n} \sum_{i} (y_i - \hat{y}_i)^2, \qquad \text{kind} = \frac{1}{n} \sum_{i} (y_i - \bar{y}_g)^2$$

`fallback` plays no part in `kind`: a mess with one dinner adds 0 there.

**Write `judge_by_others(mess, rice, fallback)`.** `mess` and `rice` are 1-D integer arrays of length `n`; the mess numbers can be large and in any order. **Return the 1-D array of guesses** $\hat{y}_i$ in the order of the rows, **then `honest`, then `kind`**. Do not change the inputs. One case can have 40,000 dinners, all in one mess.
