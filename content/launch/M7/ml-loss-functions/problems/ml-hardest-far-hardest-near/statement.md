Compute the batch-hard triplet loss of a set of points, and its slopes.

**Write `hardest_triplets(points, runner, margin)`.**

- `points`: float array of shape `(n, dim)` holding whole numbers; each row is a picture.
- `runner`: `n` integers, who is in each picture.
- `margin`: a number.

Take each picture in turn as the **anchor** $a$.

- Its **friend** $f$ is the picture of the same runner that is **farthest** from it, never the anchor itself.
- Its **stranger** $s$ is the picture of another runner that is **nearest** to it.
- On equal distances take the smallest index.
- An anchor with no friend or no stranger is **skipped**.

With $d(x, y)$ the straight-line distance, an anchor costs

$$\ell_a = \max(0,\; d(a, f) - d(a, s) + \text{margin})$$

The loss is the mean over all anchors that are **not skipped**, including those that cost 0. If all are skipped, the loss is 0.

**Return** the loss, the number of anchors not skipped, and an `(n, dim)` array with the slope of the loss for each coordinate. Treat the choice of $f$ and $s$ as fixed when taking the slope. An anchor that costs 0 gives no slope. A distance of 0 has slope 0. Do not change the inputs.
