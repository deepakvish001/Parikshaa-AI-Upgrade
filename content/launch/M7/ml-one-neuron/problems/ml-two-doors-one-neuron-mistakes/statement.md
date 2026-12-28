Jaya runs a hostel in Nashik with two doors. Each door has a sensor: 1 when the door is open, 0 when it is shut. Every evening she writes down the two sensors and whether the guard was really needed. She wants one **step neuron** to decide in her place:

$$z = w_1 \cdot x_1 + w_2 \cdot x_2 + b$$

Here $x_1$ and $x_2$ are the two sensors, $w_1$ and $w_2$ are the weights and $b$ is the bias. The neuron answers 1 (call the guard) when $z \ge 0$ and 0 otherwise. The weights and the bias may be **any** real numbers.

Two sensors have four patterns. They always come in this order: `00`, `01`, `10`, `11`, with $x_1$ first. For each pattern you know on how many days the guard was needed (`yes`) and on how many he was not (`no`). An answer of 1 is wrong on the `no` days of that pattern, an answer of 0 on its `yes` days.

**Write `fewest_wrong(yes, no)`.** Both are integer arrays of length 4. Return the smallest number of wrong days that a single step neuron can have, and the four answers (0 or 1, in the same order) of a neuron that reaches it. If several sets of answers are equally good, return the one that comes first when the four digits are read as one number, so `0 0 1 1` comes before `0 1 0 0`.

The program around your function reads the cases and prints the results.
