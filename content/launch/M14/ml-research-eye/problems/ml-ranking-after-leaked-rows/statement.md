A quiz site in Bhopal ranks `m` models by their score on the same `n` questions. Later it turns out that many questions were in the models' training data, and not the same ones for each model. Which places in the ranking can still be believed?

For every model and question you know two things: was the answer **right**, and was the question **leaked** (in that model's training data)? A question that is not leaked for a model is **clean** for it. Every model has at least one clean question.

### One model

- **Reported**: the share of right answers on all $n$ questions.
- **Clean**: the share $p$ of right answers on the model's own $k$ clean questions.
- **Interval** for the clean score, from low to high, with $z = 1.96$:

$$\frac{p + \frac{z^2}{2k}}{1 + \frac{z^2}{k}} \pm \frac{z}{1 + \frac{z^2}{k}} \cdot \sqrt{\frac{p \cdot (1 - p)}{k} + \frac{z^2}{4k^2}}$$

### Two models

Two clean scores come from different questions, and some questions are harder. So compare models A and B only on the $k$ questions that are **clean for both**. Let $b$ be the number of them that only A got right, and $c$ the number that only B got right. To keep small samples honest, half a question is added to each of the four outcomes (both right, only A, only B, none). With $N = k + 2$ the lead of A over B is $d = (b - c) / N$, and its interval is

$$d \pm z \cdot \frac{\sqrt{b + c + 1 - \frac{(b - c)^2}{N}}}{N}$$

This also works for $k = 0$. An end may lie beyond -1 or 1; leave it so. If the whole interval is above 0, the lead of A **holds**. If all of it is below 0, the lead is **reversed**. Otherwise it is **open**. In all tests, no end of such an interval is closer to 0 than `0.000001`.

### The table

The published ranking goes by the reported score, highest first; with equal scores the model with the smaller index stands higher. For a model, look at all models that stand **below** it and count the leads that hold, that are reversed and that are open.

**Write three functions**; the last one uses the first two:

- `clean_scores(right, leaked)` returns four arrays with `m` numbers: reported, clean, low, high.
- `leads(right, leaked)` returns two arrays of shape `(m, m)`: the low and the high end of the interval for the lead of model `i` over model `j`, for all `i` and `j`. The diagonal is not used.
- `recheck_table(right, leaked)` returns the published order (model indices from 0, highest first), and three arrays in this order: how many leads hold, are reversed, are open.

`right` and `leaked` are integer arrays of 0 and 1 with shape `(m, n)`. Do not change the inputs. The program around your functions reads the cases and prints the results.
