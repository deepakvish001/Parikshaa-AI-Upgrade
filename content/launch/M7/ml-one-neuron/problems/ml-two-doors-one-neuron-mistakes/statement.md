Find the smallest number of wrong days a single step neuron can have on two on/off sensors.

The neuron is

$$z = w_1 \cdot x_1 + w_2 \cdot x_2 + b$$

where $x_1$, $x_2$ are the sensors (0 or 1), $w_1$, $w_2$ the weights and $b$ the bias. It answers 1 when $z \ge 0$ and 0 otherwise. The weights and bias may be **any** real numbers.

The four sensor patterns always come in this order: `00`, `01`, `10`, `11`, with $x_1$ first. For each pattern you know on how many days a guard was needed (`yes`) and was not (`no`). An answer of 1 is wrong on the `no` days of that pattern, an answer of 0 on its `yes` days.

**Write `fewest_wrong(yes, no)`.** Both are integer arrays of length 4.

**Return** the smallest number of wrong days, and the four answers (0 or 1, in the same order) of a neuron that reaches it. If several sets of answers are equally good, return the one that comes first when the four digits are read as one number, so `0 0 1 1` comes before `0 1 0 0`.
