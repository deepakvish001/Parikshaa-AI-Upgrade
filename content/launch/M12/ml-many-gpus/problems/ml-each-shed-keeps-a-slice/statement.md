`P` sheds train the same model of `N` weights. Adam needs two extra notes for every weight, and it is a waste to keep all of them in every shed. So the weights are cut into `P` slices in order, and shed `p` keeps the notes of slice `p` only. When `N` does not divide evenly, the first `N mod P` slices are one longer. A slice may be empty.

In step $k = 1, 2, \ldots, K$ every shed has its own gradient for **all** `N` weights. Then:

1. Shed `p` collects slice `p` of every shed's gradient and takes the plain mean over the `P` sheds.
2. The sheds find the length $G$ of the **whole** mean gradient. If $G$ is larger than `clip`, the mean gradient is multiplied by $\text{clip} / G$.
3. Shed `p` updates its own slice with the scaled gradient $g$, by the rule below.
4. Every shed gets all new slices of `w`.

The rule of step 3 is Adam; the notes $m$ and $v$ start at 0:

$$m = \beta_1 m + (1 - \beta_1) g, \quad v = \beta_2 v + (1 - \beta_2) g^2$$

$$w = w - \eta \cdot \frac{m / (1 - \beta_1^k)}{\sqrt{v / (1 - \beta_2^k)} + \epsilon}$$

Numbers go straight from shed to shed, never through a third one. In one step shed `p` sends: to each other shed, that shed's slice of its own gradient; to each other shed, **one** number for step 2; and to each other shed, its new slice of `w`.

**Write `train_in_slices(w, grads, lr, b1, b2, eps, clip)`.** `w` has shape `(N,)` and `grads` has shape `(K, P, N)`. Here `lr` is $\eta$, `b1` is $\beta_1$, `b2` is $\beta_2$ and `eps` is $\epsilon$. Return four things: the final weights; the `K` lengths $G$ before scaling; for each shed, how many numbers of $m$ and $v$ it keeps in all; for each shed, how many numbers it sends in one step. Do not change the inputs.

The program around your function reads the cases and prints the results.
