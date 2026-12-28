A trader in Nashik guesses tomorrow's onion price every evening. At the end of the season he wants to know how good the guesses were. For day $i$ the true price is $y_i$, the guess is $p_i$, and there are $n$ days. He asks for four numbers:

$$\text{MAE} = \frac{1}{n} \sum_{i} |p_i - y_i|$$

$$\text{MSE} = \frac{1}{n} \sum_{i} (p_i - y_i)^2$$

$$\text{RMSE} = \sqrt{\text{MSE}}$$

$$R^2 = 1 - \frac{\sum_{i} (p_i - y_i)^2}{\sum_{i} (y_i - \bar{y})^2}$$

Here $\bar{y}$ is the mean of the true prices. $R^2$ compares the guesses with someone who says $\bar{y}$ every day: 1 is perfect, 0 is no better than that person, and it can go **below 0**.

If all the true prices are equal, the fraction has 0 below it. Then $R^2$ is `1.0` when every guess is exactly right and `0.0` otherwise.

**Write `four_errors(truth, guess)`.** Both are 1-D arrays of whole rupees with dtype `int32`, the way the market's file stores them. Return MAE, MSE, RMSE and $R^2$, in this order. Do not change the inputs.

The program around your function reads the cases and prints the results.
