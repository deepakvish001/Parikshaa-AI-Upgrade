A cricket scoring team has `m` ready models. Each one forecasts the total runs of an innings. For `n` past innings they have all forecasts and the true runs; for `q` new innings they have only the forecasts. **Give one forecast of the runs for each new innings.** You decide how to use the models.

What the team knows about its models:

- They look at different things (pitch, batting, weather), and most of them see only a part of the picture.
- Some are nearly the same model under two names, and several share one idea.
- One of them is always off by about the same number of runs. Another swings far too much or far too little around the usual total.
- The past forecasts were meant to be made **before** the result was known. For most models that is so. In some cases, though, one model did its past forecasts again later, when the results were already out. Nobody admits it.
- Last season they gave the most weight to what had worked best in the past. On paper it was brilliant; on new innings it was sometimes worse than saying the usual total every time.

In each case the error is measured against how much the true runs $y_1, \dots, y_q$ of the new innings spread around their own mean $\bar{y}$; $\hat{y}_i$ is your forecast:

$$E = \sqrt{\frac{\sum_{i=1}^{q} (\hat{y}_i - y_i)^2}{\sum_{i=1}^{q} (y_i - \bar{y})^2}}$$

The score is the average of $E$ over the cases of one test file. **Smaller is better**, and an answer passes when $\text{score} \le 0.30$.

**Write `blend_runs(past, runs, new)`.** `past` is a float array of shape `(n, m)`, `runs` holds the `n` true totals, and `new` has the shape `(q, m)` with the models in the same order. Return `q` numbers. Do not change the inputs.

The program around your function reads the cases and prints your answers.
