**Find the bug** in a softmax classifier whose loss never gets near 0.

Each photo is a row $x$ and belongs to one of $C$ classes, from 0. The model has one weight matrix $W$ `(d, C)`, and the logits are $z = xW$.

**`train(X, y, W, lr, steps)` should** work like this. `X` has shape `(n, d)`, `y` holds the `n` right classes, $lr$ is the learning rate. In each of `steps` steps, on all $n$ photos:

- Turn logits into chances and take the mean cross entropy at the present $W$ (natural log):

$$p_{ik} = \frac{\exp(z_{ik})}{\sum_{j} \exp(z_{ij})} \qquad L = -\frac{1}{n} \sum_{i=1}^{n} \log p_{i, y_i}$$

- Note $L$, then move $W$ against the exact gradient of this $L$:

$$W \leftarrow W - lr \cdot \nabla_W L$$

Return the final `W` and the noted losses. Logits may be thousands apart, and every loss must still be finite. Do not change the inputs.

Two functions are right and stay as they are. `softmax(Z)` turns each row of logits into chances. `cross_entropy(Z, y)` takes a matrix of logits and returns the mean cross entropy and its gradient with respect to those logits.

**What people see.** Training is stable and the loss falls, but with 10 classes it hangs just above 1.46, even when every photo is read right with full confidence. A model that starts sure and wrong hardly learns.

**Find what is wrong and repair `train`.**
