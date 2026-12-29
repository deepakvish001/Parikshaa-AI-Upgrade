Implement **dropout** that switches off some outputs during training and keeps the average level the same.

`x` holds a layer's outputs, one row per photo. `draws` has the same shape, one random number from 0 to 1 per entry. `rate` is the share to switch off.

- **Training:** an entry becomes 0 when its draw is **less than** `rate`. A draw equal to `rate` keeps it. Every kept entry is divided by the share that stays:

$$y = \frac{x}{1 - \text{rate}}$$

- **Evaluation:** nothing is switched off or rescaled. The draws are ignored.

**Write `drop_and_rescale(x, draws, rate, training)`.** `x` and `draws` are 2-D float arrays and `training` is `True` or `False`. Return an array shaped like `x`. Do not change `x` or `draws`.

The program calls your function with `training=True`, then with `training=False` on the same arrays.
