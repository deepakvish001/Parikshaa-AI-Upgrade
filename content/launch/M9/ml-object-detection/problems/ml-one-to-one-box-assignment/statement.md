Pair each true vehicle with exactly **one** guess at least total cost, and compute the loss.

`logits` `(N, K + 1)`: scores of $K$ classes and, **last**, "nothing". `boxes` `(N, 4)` and `truths` `(M, 4)`, rows `cx, cy, w, h`. `labels` `(M,)`, 0 to $K - 1$.

With $p_i$ the softmax of row $i$, pairing guess $i$ with vehicle $k$ costs

$$\text{cost}_{ik} = -a \cdot p_i[\text{label}_k] + b \cdot \text{L1}_{ik} + g \cdot (1 - \text{GIoU}_{ik})$$

- $a$, $b$, $g$ are `w_class`, `w_box`, `w_giou`.
- $\text{L1}$ is the sum of the four absolute differences.
- $\text{GIoU} = \text{IoU} - \frac{E - U}{E}$, $U$ the union area, $E$ the area of the smallest upright box around both.

**Pairing.** Exactly $\min(N, M)$ pairs, no guess or vehicle twice, with the **smallest sum of costs**. Extra vehicles are unused.

**Loss.** A paired guess's target is its vehicle's label, others "nothing". With $P = \max(1, \text{number of pairs})$:

$$\text{loss} = a \cdot \frac{\sum_i v_i \cdot (-\log p_i[\text{target}_i])}{\sum_i v_i} + \frac{b}{P} \sum_{\text{pairs}} \text{L1} + \frac{g}{P} \sum_{\text{pairs}} (1 - \text{GIoU})$$

$v_i$ is 1 for paired guesses, `w_empty` for others; natural log.

**Write `match_and_loss(logits, boxes, labels, truths, w_class, w_box, w_giou, w_empty)`** returning the smallest cost sum (0 with no vehicles) and the loss. Only NumPy is available, so write the pairing yourself. Logits reach 1000 and the loss must stay exact. In every test all cheapest pairings give the same loss. Do not change the inputs.
