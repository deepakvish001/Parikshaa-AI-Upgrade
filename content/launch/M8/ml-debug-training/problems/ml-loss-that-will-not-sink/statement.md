A lab reads handwritten marks on answer sheets. Each photo is a row $x$ of numbers and belongs to one of $C$ kinds, numbered from 0. The model has one weight matrix $W$ of shape `(d, C)`, and the scores (logits) of a photo are $z = xW$.

This is what `train(X, y, W, lr, steps)` **should** do. `X` has shape `(n, d)`, `y` holds the `n` right kinds, and $lr$ is the learning rate. In each of the `steps` steps, with all $n$ photos:

- Turn the scores into chances, where $k$ runs over the kinds, and take the mean cross entropy at the present $W$ (natural log, $y_i$ is the right kind of photo $i$):

$$p_{ik} = \frac{\exp(z_{ik})}{\sum_{j} \exp(z_{ij})} \qquad L = -\frac{1}{n} \sum_{i=1}^{n} \log p_{i, y_i}$$

- Note $L$, then move $W$ against the exact gradient of this $L$:

$$W \leftarrow W - lr \cdot \nabla_W L$$

Return the final `W` and the list of noted losses. Scores may be as far apart as thousands, and every loss must still be finite. Do not change the inputs.

Two functions in the program are right and stay as they are. `softmax(Z)` turns each row of scores into chances. `cross_entropy(Z, y)` takes a matrix of **scores** and returns the mean cross entropy and its gradient with respect to those scores.

**What people see.** The training is stable and the loss falls, but it never gets near 0. With 10 kinds it hangs just above 1.46, even when every photo is read right with full confidence. A model that starts out sure and wrong hardly learns at all.

The program runs. **Find what is wrong and repair `train`.**
