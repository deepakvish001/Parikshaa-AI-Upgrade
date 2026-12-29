**Repair `train(X, y, keep, sizes, w, lr, steps)`** so that training on `k` machines (**sheds**) always agrees with one big machine. Now the weights drift away, more with every step, and the printed loss is wrong too; it agrees only when every shed has the same number of usable rows.

The rows are dealt out in order: the first `sizes[0]` rows go to shed 0, the next `sizes[1]` rows to shed 1, and so on. A shed may get no row at all. A row with `keep = 0` must not count anywhere, whatever its `y` says; every other row has `keep = 1`.

The model is $\hat{y} = x \cdot w$. Over all the $N$ rows of all sheds with `keep = 1`:

$$\text{loss}(w) = \frac{1}{N} \sum (x \cdot w - y)^2 \qquad w \leftarrow w - \text{lr} \cdot \nabla \text{loss}(w)$$

The program sends one report from every shed and joins the reports. The helper `shed_report` is right and may stay as it is.

`train` takes `steps` training steps from `w` and returns the new weights and the loss **at those new weights**. If no row at all is usable, the weights do not move and the loss is 0. Do not change the inputs. `X` has shape `(n, d)`; `y` and `keep` have shape `(n,)`; `w` has shape `(d,)`.
