A lab trains a small network that names the soil in a photo. It learns the training photos by heart, so a junior engineer adds **dropout**: while training, some outputs of a layer are switched off by chance, and the next layer cannot lean on any single one.

`x` holds the outputs of the layer, one row per photo. `draws` has the same shape and holds one random number from 0 to 1 for every entry of `x`. `rate` is the share to switch off.

- **Training:** an entry is switched off (it becomes 0) when its draw is **less than** `rate`. A draw equal to `rate` keeps the entry. To hold the average level of the layer, every kept entry is divided by the share that stays:

$$y = \frac{x}{1 - \text{rate}}$$

- **Evaluation:** nothing is switched off and nothing is rescaled. The draws are ignored.

**Write `drop_and_rescale(x, draws, rate, training)`.** `x` and `draws` are 2-D float arrays and `training` is `True` or `False`. Return an array of the same shape as `x`. Do not change `x` or `draws`.

The program around your function reads the cases. For each case it calls your function with `training=True`, prints the result, then calls it with `training=False` on the same arrays and prints again.
