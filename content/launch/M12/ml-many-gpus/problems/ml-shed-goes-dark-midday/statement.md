Sheds train one linear model together, but the power is not steady: sheds go dark and come back during the day. No row may be lost or used twice.

There are `n` rows. Row `i` has features `X[i]` (`d` numbers) and a target `y[i]`. The weights `w` start at 0. The rows wait in a queue in the order 0, 1, ..., n−1. Steps are numbered 1, 2, 3, ..., and in each step:

1. **Join.** The sheds that join in this step are added to the present ones.
2. **Deal.** The first `G` rows of the queue (all of them if fewer are left) are taken out and dealt one by one, like cards, to the present sheds in rising order of shed number, again and again, until none is left. If no shed is present, no row is taken and the step does nothing.
3. **Go dark.** The sheds that go dark in this step do so now, before they send anything. Their rows of this step go back to the **front** of the queue, in rising order of row number, and count as not used. The shed is away until it joins again in a later step.
4. **Update.** Let $R$ be the rows whose shed is still there. Each of them has the same pull on the weights, however many arrived. With all errors taken at the old $w$:

$$w = w - \frac{\eta}{G} \sum_{i \in R} (w \cdot X_i - y_i)\, X_i$$

The day ends after the step in which the last row was used.

**Write `day_with_dark_sheds(X, y, lr, G, S, events)`.** `X` has shape `(n, d)`, `y` has shape `(n,)`, `lr` is $\eta$ and shed numbers are 0 to `S − 1`. `events` is an integer array of shape `(E, 3)`; a row is `step, shed, kind`, where kind 1 means join and kind 0 means go dark. Its rows come in **any order**. No shed is present before step 1. Return the number of the last step, the final weights, and for each of the `S` sheds how many rows of it were used. Events after the last step do not matter. Do not change the inputs.

The program around your function reads the cases and prints the results.
