A new detector for a parking lot gives a fixed number of guesses for each photo and needs no clean-up afterwards. That works only if, in training, each true vehicle is paired with **one** guess, and every other guess learns to say "nothing here".

There are $N$ guesses and $M$ vehicles. `logits` has shape `(N, K + 1)`: the raw scores of $K$ classes and, in the **last** column, of "nothing". `boxes` has shape `(N, 4)` and `truths` has shape `(M, 4)`, both with rows `cx, cy, w, h` (centre, width, height). `labels` has shape `(M,)` with classes from 0 to $K - 1$.

Let $p_i$ be the softmax of row $i$ of `logits`. The cost of pairing guess $i$ with vehicle $k$ is

$$\text{cost}_{ik} = -a \cdot p_i[\text{label}_k] + b \cdot \text{L1}_{ik} + g \cdot (1 - \text{GIoU}_{ik})$$

- $a$, $b$ and $g$ are the numbers `w_class`, `w_box` and `w_giou`.
- $\text{L1}$ is the sum of the four absolute differences of `cx, cy, w, h`.
- $\text{GIoU} = \text{IoU} - \frac{E - U}{E}$, where $U$ is the area that the two boxes cover together and $E$ is the area of the smallest upright box around both.

**Pairing.** Make exactly $\min(N, M)$ pairs. No guess and no vehicle is in two pairs. Choose them so that the **sum of the costs is as small as possible**. Vehicles left over when $M > N$ are not used at all.

**Loss.** The target class of a paired guess is its vehicle's label; for every other guess it is "nothing". With $P = \max(1, \text{number of pairs})$:

$$\text{loss} = a \cdot \frac{\sum_i v_i \cdot (-\log p_i[\text{target}_i])}{\sum_i v_i} + \frac{b}{P} \sum_{\text{pairs}} \text{L1} + \frac{g}{P} \sum_{\text{pairs}} (1 - \text{GIoU})$$

Here $v_i$ is 1 for a paired guess and `w_empty` for every other one, and the logarithm is the natural one.

**Write `match_and_loss(logits, boxes, labels, truths, w_class, w_box, w_giou, w_empty)`** that returns the smallest sum of costs and the loss. The sum is 0 when there are no vehicles. Only NumPy is there, so the pairing is yours to write. Logits go up to 1000 in size, and the loss must stay exact. In every test all cheapest pairings give the same loss. Do not change the inputs.
