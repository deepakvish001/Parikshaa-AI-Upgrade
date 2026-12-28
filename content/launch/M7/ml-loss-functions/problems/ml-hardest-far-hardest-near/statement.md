Cameras along a relay race take pictures of the runners, and a model turns every picture into a point. Pictures of one runner should be nearer to each other than to anyone else's.

Take each picture in turn as the **anchor** $a$.

- Its **friend** $f$ is the picture of the same runner that is **farthest** from it, never the anchor itself.
- Its **stranger** $s$ is the picture of another runner that is **nearest** to it.
- If several pictures are equally far, take the one with the smallest index.
- An anchor that has no friend or no stranger is **skipped**.

With $d(x, y)$ the straight-line distance, an anchor costs

$$\ell_a = \max(0,\; d(a, f) - d(a, s) + \text{margin})$$

The loss is the mean over all anchors that are **not skipped**, also those that cost 0. If all are skipped, the loss is 0.

**Write `hardest_triplets(points, runner, margin)`.** `points` is a float array of the shape `(n, dim)` that holds whole numbers, and `runner` holds `n` integers. Return the loss, the number of anchors that were not skipped, and an `(n, dim)` array with the slope of the loss for each coordinate. The choice of $f$ and $s$ is treated as fixed when you take the slope. An anchor that costs 0 gives no slope. A distance of 0 has the slope 0. Do not change the inputs.
