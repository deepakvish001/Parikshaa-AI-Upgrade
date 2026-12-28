A model is trained in `k` **sheds** joined by conveyor belts. The rows of the data are dealt out in order: the first `sizes[0]` rows go to shed 0, the next `sizes[1]` rows to shed 1, and so on. A shed may get no row at all.

Some rows have no usable target. Such a row has `keep = 0`: it must not count anywhere, whatever its `y` says. Every other row has `keep = 1`.

The model is $\hat{y} = x \cdot w$. Over all the $N$ rows of all sheds with `keep = 1`, the loss and one training step are

$$\text{loss}(w) = \frac{1}{N} \sum (x \cdot w - y)^2 \qquad w \leftarrow w - \text{lr} \cdot \nabla \text{loss}(w)$$

The program in the editor sends one report from every shed and joins the reports on the belt. When every shed has the same number of usable rows, it agrees with a run in **one big shed** that holds all the rows. In other runs the weights drift away, more with every step, and the loss it prints is wrong too.

**Repair `train(X, y, keep, sizes, w, lr, steps)`** so that it always agrees with the one big shed. It takes `steps` training steps from `w` and returns the new weights and the loss **at those new weights**. The helper `shed_report` is right and may stay as it is. If no row at all is usable, the weights do not move and the loss is 0. Do not change the inputs.

`X` has shape `(n, d)`; `y` and `keep` have shape `(n,)`; `w` has shape `(d,)`.
