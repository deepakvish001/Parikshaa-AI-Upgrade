Cut the learning rate when the validation loss stops improving.

Keep the `best` loss so far (infinity at first), a counter `wait` and a counter `resting`, both 0 at first. For each loss, in this order:

1. If $\text{loss} < \text{best} \cdot (1 - \text{gain})$, it is a real improvement: it becomes `best` and `wait` becomes 0. If not, `best` stays and `wait` grows by 1.
2. If `resting` is more than 0, it falls by 1 and `wait` becomes 0.
3. If `wait` is now **more than** `patience`, cut the rate: it becomes the larger of `rate · factor` and `smallest`. Then `resting` becomes `rest` and `wait` becomes 0. This happens also when the rate is already at `smallest`.

A loss can be `nan`. It is never an improvement.

**Write `easier_pace(losses, rate, factor, patience, gain, rest, smallest)`.** `losses` is a 1-D float array. Return a float array with the rate **after** each check, and a list of the check numbers, counted from 1, at which the rate really became smaller.
