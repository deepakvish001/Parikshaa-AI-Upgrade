A dairy lab trains a model that puts each milk packet into one of `K` classes, from fresh to spoiled. For a packet the model gives `K` scores $z_1, \dots, z_K$ and one more number $u$ that tells how sure it is. A junior engineer wrote the loss and its gradient by hand, and you review them.

This is what `loss_and_slopes(Z, u, y)` **should** do. `Z` has shape `(m, K)`, one row of scores for each of the `m` packets. `u` has shape `(m,)`, and `y` holds the right class of each packet, from 0 to `K - 1`. For one packet, with natural logs:

- The sureness is $s = \log(1 + \exp(u))$.
- The chance of class $k$ is

$$p_k = \frac{\exp(s \, z_k)}{\sum_{j} \exp(s \, z_j)}$$

- The packet's loss is $-\log p_y$.

The loss $L$ of the batch is the **mean** over its `m` packets. With $e_k = p_k - 1$ for the right class and $e_k = p_k$ for all others, the slopes of $L$ for this packet are

$$\frac{\partial L}{\partial z_k} = \frac{s \, e_k}{m} \qquad \frac{\partial L}{\partial u} = \frac{1}{m} \cdot \frac{\exp(u)}{1 + \exp(u)} \cdot \sum_{k} e_k \, z_k$$

Return $L$, the array of slopes for `Z` (shape `(m, K)`) and the array of slopes for `u` (shape `(m,)`). These formulas are right, and the answer must match their true value for **every** input the constraints allow. Do not change the inputs.

**What people see.** For the first few hundred steps the numbers agree with a slow, exact check in every digit. Then one single packet makes the loss of its whole batch `inf` or `nan`, and from the next step on every weight is `nan`. A smaller learning rate only moves the day on which it happens. Someone cut the scores off at a largest value: the `nan` went away, but now the loss of badly wrong packets is too small.

The program runs. **Find what is wrong and repair `loss_and_slopes`.**
