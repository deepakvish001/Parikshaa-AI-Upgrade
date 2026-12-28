The next ball of a cricket match can end in a few ways. For each way we know the runs it gives, $x_i$, and its **chance**, $p_i$. All the chances add up to 1. Such a table is called a **distribution**. In this league a fine can take runs away, so a value may be negative.

The **mean** $m$ is the average number of runs per ball over a very long time. A value with a bigger chance counts for more:

$$m = \sum_i p_i \cdot x_i$$

The **variance** $v$ says how far the runs usually fall from the mean. It is the same kind of average, taken over the squared distances from $m$:

$$v = \sum_i p_i \cdot (x_i - m)^2$$

**Write `runs_mean_and_variance(runs, chance)`.** Both are 1-D arrays of the same length: `runs` holds whole numbers and `chance` holds floats. Return the mean and the variance, in this order. Do not change the inputs.

A table with only the values 0 and 1 (say, no wicket and wicket) is a normal case, and so is a table with one single value.
