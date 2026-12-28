A runner whose lap time stops improving changes the training after a few flat days, then waits to see what the change does. A learning rate can be handled the same way, by watching the **validation loss** after every check.

Keep the `best` loss so far (infinity before the first check), a counter `wait` and a counter `resting`, both 0 at the start. For each loss, in this order:

1. If $\text{loss} < \text{best} \cdot (1 - \text{gain})$, the loss is a real improvement: it becomes `best`, and `wait` becomes 0. If not, `best` stays as it is and `wait` grows by 1.
2. If `resting` is more than 0, it falls by 1 and `wait` becomes 0.
3. If `wait` is now **more than** `patience`, the rate is cut: it becomes the larger of $\text{rate} \cdot \text{factor}$ and `smallest`. Then `resting` becomes `rest` and `wait` becomes 0. This happens also when the rate is already at `smallest`.

A loss can be `nan`, when training broke for a moment. It is never an improvement.

**Write `easier_pace(losses, rate, factor, patience, gain, rest, smallest)`.** `losses` is a 1-D float array. Return two things: a float array with the rate **after** each check, and a list of the check numbers, counted from 1, at which the rate really became smaller.

The program around your function reads the cases and prints the results.
