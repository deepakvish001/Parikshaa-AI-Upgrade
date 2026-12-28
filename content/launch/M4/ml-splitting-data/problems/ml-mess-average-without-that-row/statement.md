A college in Mysuru has many messes. For every dinner a clerk wrote down the mess number and the rice that was eaten, in kilos. The kitchen guesses the rice of a dinner by a simple rule: **the average of the dinners of the same mess**.

How good is this rule? If a dinner helps to make the average that is then compared with it, the test is too kind. So each dinner must be judged by the **other** dinners only. For dinner $i$ in mess $g$, with rice $y_i$, the guess is

$$\hat{y}_i = \text{average of } y_j \text{ over all } j \neq i \text{ in mess } g$$

If a mess has only one dinner, nobody is left to ask, and the guess is `fallback`.

You also want to know how kind the wrong test would have been. Let $\bar{y}_g$ be the average of **all** dinners of mess $g$, with dinner $i$ itself inside. Over all `n` dinners of the list:

$$\text{honest} = \frac{1}{n} \sum_{i} (y_i - \hat{y}_i)^2, \qquad \text{kind} = \frac{1}{n} \sum_{i} (y_i - \bar{y}_g)^2$$

`fallback` plays no part in `kind`: a mess with one dinner adds 0 there.

**Write `judge_by_others(mess, rice, fallback)`.** `mess` and `rice` are 1-D integer arrays of length `n`; the mess numbers can be large and in any order. Return the 1-D array of the guesses $\hat{y}_i$ in the order of the rows, then `honest`, then `kind`. Do not change the inputs. One case can have 40,000 dinners, all in one mess.

The program around your function reads the cases and prints the results.
