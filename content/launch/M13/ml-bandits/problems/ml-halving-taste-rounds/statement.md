A hostel mess has `k` pulao recipes and will cook `horizon` plates in all. At most `budget` of them are for **tasting**; all plates left after the tasting are cooked with the one recipe that won.

The tasting goes in rounds, and weak recipes leave early. Let $L$ be the number of rounds needed to come down from `k` recipes to 1 when a round with $s$ recipes keeps $\lceil s/2 \rceil$ of them. So 5 recipes go 5, 3, 2, 1 and $L = 3$.

In a round with $s$ recipes left:

1. Every recipe left gets the same number of **new** tasting plates:

$$n = \left\lfloor \frac{\text{budget}}{s \cdot L} \right\rfloor$$

2. Compare the recipes by the average mark over **all their tasting plates so far**, earlier rounds too.
3. Keep the best $\lceil s/2 \rceil$. Averages that differ by at most `1e-9` are equal, and then the lower recipe number stays.

`table[a][j]` is the mark that plate number `j` of recipe `a` gets, `j` from 0. Each recipe uses its plates in order. The mess sees only the marks of plates it cooked for tasting.

At the end we judge the plan with the true averages `means`, which the mess never sees. The **regret** is the sum over all `horizon` plates of the best true average minus the true average of the recipe on that plate.

**Write `taste_and_serve(table, means, budget, horizon)`.** Return the winner, an array with the number of plates cooked of each recipe (tasting and serving together), and the regret. With one recipe there is no tasting. Do not change the inputs.

The program around your function reads the cases and prints the results.
