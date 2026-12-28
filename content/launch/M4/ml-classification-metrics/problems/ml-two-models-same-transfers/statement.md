A wallet company in Indore has two fraud models, A and B. Both scored the **same** transfers, and A looks better. Before changing anything, the team asks: is the difference real, or could another set of transfers have turned it around?

There are $m$ frauds and $n$ honest transfers. For one model, give every transfer a **place** between 0 and 1:

- the place of a fraud is the share of honest transfers with a **lower** score;
- the place of an honest transfer is the share of frauds with a **higher** score;
- in both, an equal score on the other side counts as one half.

The mean place of the frauds is the model's $\text{AUC}$. (The mean place of the honest transfers is the same number.)

Every fraud now has a pair of places, one from A and one from B. Let $F$ be the $2 \times 2$ covariance table of these $m$ pairs, dividing by $m - 1$. Let $H$ be the same table for the $n$ honest pairs, dividing by $n - 1$. Then

$$S = \frac{F}{m} + \frac{H}{n} \qquad v = S_{AA} + S_{BB} - 2 S_{AB} \qquad se = \sqrt{v} \qquad z = \frac{AUC_A - AUC_B}{se}$$

If $v$ is 0, no size of the doubt is known, and we state $z = 0$. In the tests $v$ is either exactly 0 or at least $10^{-9}$, so treat anything smaller than $10^{-12}$ as 0.

**Write `compare_models(a, b, fraud)`.** `a` and `b` are 1-D integer arrays with the scores of the two models, `fraud` a 1-D array of 0 and 1, one entry a transfer. Return $AUC_A$, $AUC_B$, $se$ and $z$. Do not change the inputs. One case can have 50,000 transfers, so there is no time to look at every pair of a fraud and an honest transfer, and a table of all the pairs is too big.

The program around your function reads the cases and prints the results.
