From `m` ready models' forecasts of an innings' total runs, give one forecast for each new innings.

**Write `blend_runs(past, runs, new)`.** `past` `(n, m)` floats: forecasts for past innings, `runs` their `n` true totals, `new` `(q, m)` forecasts for new innings, same model order. Return `q` numbers. Do not change the inputs.

What the team knows:

- Models look at different things (pitch, batting, weather); most see only part of the picture.
- Some are nearly the same model twice, and several share one idea.
- One is always off by about the same number of runs; another swings far too much or too little around the usual total.
- Past forecasts should have been made **before** results. In some cases one model redid its past forecasts later, with results out. Nobody admits it.
- Weighting by past best worked brilliantly on paper, but on new innings was sometimes worse than saying the usual total every time.

With true runs $y_i$ of the new innings, their mean $\bar{y}$ and your $\hat{y}_i$:

$$E = \sqrt{\frac{\sum_{i=1}^{q} (\hat{y}_i - y_i)^2}{\sum_{i=1}^{q} (y_i - \bar{y})^2}}$$

The score is the mean of $E$ over a test file's cases. **Smaller is better**; you pass when $\text{score} \le 0.30$.
