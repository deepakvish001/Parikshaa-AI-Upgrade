Count how many ways of splitting all the plants into two beds give a mean gap at least as large as the real one.

**Write `lucky_gap(a, b)`.** `a` and `b` are 1-D integer arrays: heights in millimetres in the two real beds. With $N = n_a + n_b$ plants, take every split with $n_a$ in the first bed, all equally likely. Plants are distinct, even with equal heights.

$$\text{gap} = \left| \frac{\text{sum of bed 1}}{n_a} - \frac{\text{sum of bed 2}}{n_b} \right|$$

**Return two numbers:** the number of splits whose gap is **at least as large as** the real one (the real split included), and that count divided by the number of all splits. The count must be exact: an equal gap counts. Do not change the inputs.
