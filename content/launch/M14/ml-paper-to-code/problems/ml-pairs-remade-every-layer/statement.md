A detector answers with a fixed number of guesses for each picture. Its decoder has several layers, and **every** layer gives a full set of guesses that is trained. Build the training signal of the whole decoder: the pairs, the losses and the gradient that flows back.

### Setup

There are $K$ layers, $S$ pictures in the batch and $Q$ guesses for each picture. For layer $k$, picture $s$ and guess $i$ the decoder gives $C + 1$ raw scores (classes $0$ to $C - 1$, and **last** the class "nothing") and a box `(cx, cy, w, h)`: centre, width and height as parts of the picture. $p$ is the softmax of the scores.

Picture $s$ has $M_s$ true objects, $0 \le M_s \le Q$, each with a class and a box in the same form. The true objects are the same for every layer.

For two boxes let $I$ be the area they share, $U$ the area they cover together and $A$ the area of the smallest upright box around both. A box may stick out of the picture; nothing is cut off. Then

$$\text{GIoU} = \frac{I}{U} - \frac{A - U}{A}$$

and $\text{L1}$ is the sum of the absolute differences of `cx, cy, w, h`.

### Method

**Pairs.** In each layer and each picture, every true object $j$ gets a guess of its own, $\pi(j)$. Of all such choices take the one with the smallest sum of the costs

$$\text{cost}(i, j) = -a \cdot p_i[\text{class}_j] + b \cdot \text{L1}(i, j) - g \cdot \text{GIoU}(i, j)$$

Each layer makes its pairs from its own guesses only.

**Losses of a layer.** The target class of a paired guess is the class of its object, and of every other guess "nothing". The weight $v$ of a guess is 1 if it is paired and $v_0$ if not. The class loss is one weighted mean over **all guesses of all pictures** of the layer:

$$L_{\text{class}} = \frac{\sum v_i \cdot (-\log p_i[\text{target}_i])}{\sum v_i}$$

The box losses are sums over all pairs of all pictures, divided by $D = \max(1, \sum_s M_s)$:

$$L_{\text{box}} = \frac{1}{D} \sum \text{L1}, \qquad L_{\text{giou}} = \frac{1}{D} \sum (1 - \text{GIoU})$$

The logarithm is the natural one. The loss of the decoder is the sum over the layers of $a \cdot L_{\text{class}} + b \cdot L_{\text{box}} + g \cdot L_{\text{giou}}$, with the same $a$, $b$, $g$ as in the costs.

**Gradient.** Find the derivative of the decoder's loss for every raw score and every box number of every guess. The pairs are taken as fixed: nothing flows through the choice of $\pi$.

### What is reported

The program around your functions prints for each layer the pairs, how many objects changed their guess since the layer before (0 for the first layer), the three losses, and the gradient summed over all guesses for each class and for each box number; at the end the loss of the decoder and the Euclidean lengths of the two gradient arrays.

**Write two functions, the first used by the second:**

- `pair(cost)` takes an array of shape `(Q, M)` and returns an integer array of shape `(M,)`: the guess of each object. SciPy is not there.
- `decoder_loss(scores, boxes, classes, truths, a, b, g, v0)`: `scores` has shape `(K, S, Q, C + 1)`, `boxes` has shape `(K, S, Q, 4)`; `classes[s]` has shape `(M,)` and `truths[s]` shape `(M, 4)`. Return `pairs`, where `pairs[k][s]` is what `pair` gives; `parts` of shape `(K, 3)` with the class, box and GIoU loss of each layer; and the gradients `d_scores` and `d_boxes`, shaped like `scores` and `boxes`.

Scores go up to 900 in size and the losses must stay exact. Do not change the inputs.
