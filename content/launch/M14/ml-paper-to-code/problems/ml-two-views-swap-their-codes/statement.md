This method learns from photos without labels. Several cut-outs, called **views**, are taken from each photo. The first two views get a soft cluster assignment, a **code**, and every other view of the same photo must predict it. Build the codes, the loss and the gradient for the cluster centres.

### Setup

A batch has $B$ photos and $V$ views of each. A network has turned view $v$ of photo $b$ into a feature with $D$ numbers. There are $K$ **prototypes**, cluster centres with $D$ numbers each. Before anything else, every feature and every prototype is divided by its Euclidean length. Call the unit vectors $z_{vb}$ and $c_k$. The **score** is their dot product:

$$S_v[b, k] = z_{vb} \cdot c_k$$

### Codes

Only views 1 and 2 get codes. For such a view, start with the table

$$Q[b, k] = \exp(S_v[b, k] / \epsilon)$$

Then do $T$ rounds. One round is two scalings, in this order:

1. every **prototype** $k$: scale its $B$ entries so that they add up to $1 / K$,
2. every **photo** $b$: scale its $K$ entries so that they add up to $1 / B$.

After the last round multiply the whole table by $B$, so each photo's code adds up to 1. With few rounds the prototypes are then only nearly equal; that is intended. The value $\epsilon$ can be as small as `0.001`, and the table must still come out right.

### Swapped prediction

Each view $v$ predicts with a softmax over the prototypes at temperature $\tau$:

$$p_v[b, k] = \frac{\exp(S_v[b, k] / \tau)}{\sum_{j} \exp(S_v[b, j] / \tau)}$$

With natural logs, the loss of view $v$ against the code of view $i$ is

$$\ell(i, v) = -\frac{1}{B} \sum_{b} \sum_{k} Q_i[b, k] \cdot \log p_v[b, k]$$

A view never predicts its own code. The full loss is

$$L = \frac{1}{2 (V - 1)} \sum_{i = 1}^{2} \sum_{v \ne i} \ell(i, v)$$

where $v$ runs over all $V$ views except $i$.

### What is reported

The code of the first photo in view 1, the loss $L$, and the gradient of $L$ with respect to the **unit** prototypes $c_k$: each of their $K \cdot D$ numbers is a free number here, the features are fixed, and the codes are **constants**, although they were made from the prototypes.

**Write three functions**, each used by the next:

- `codes(scores, eps, rounds)` takes a table of $B$ rows and $K$ columns and returns the codes in the same shape.
- `scores_and_codes(views, protos, eps, rounds)` returns the unit features, the scores of all views and the two code tables.
- `swapped_loss(views, protos, eps, tau, rounds)` returns the first code table, the loss and the gradient with $K$ rows and $D$ columns.

`views` has the shape `(V, B, D)`, `protos` has `(K, D)`. Do not change the inputs. The program around your functions reads the cases and prints the results.
