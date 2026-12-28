Rebuild the method below from its text. The weight table is tall: it can have thousands of rows and only a few columns.

### Setup

A linear model turns $N$ rows of $m$ features, the matrix $A$, into $n$ outputs each. The wanted outputs are $Y$ ($N$ rows, $n$ columns) and the weights are $W$ ($m$ rows, $n$ columns). The loss is

$$f(W) = \frac{1}{2N} \cdot \|A W - Y\|^2$$

where $\|X\|$ is the root of the sum of the squares of all entries of $X$. All $N$ rows are used in every step, and $W_0 = 0$.

### Method

A diagonal optimiser gives every weight its own step size and forgets that weights share rows and columns. We keep two full matrices instead: $L$ ($m$ by $m$) remembers how the rows of the gradient moved together, $R$ ($n$ by $n$) does it for the columns. They start as $L_0 = \epsilon I$ and $R_0 = \epsilon I$, where $I$ is the identity matrix; $\epsilon$ is added only this once. For steps $t = 1, \dots, T$:

$$G_t = \frac{1}{N} \cdot A^\top (A W_{t-1} - Y)$$

$$L_t = L_{t-1} + G_t G_t^\top$$

$$R_t = R_{t-1} + G_t^\top G_t$$

$$D_t = L_t^{-1/4} G_t R_t^{-1/4}$$

$$W_t = W_{t-1} - \eta \cdot D_t$$

Both memories take in the current gradient before they are used, and nothing in them decays. $\eta$ is the learning rate. For a symmetric matrix $M$ with positive eigenvalues, $M^{-1/4}$ is the symmetric matrix with the same eigenvectors, where each eigenvalue $q$ becomes $q^{-1/4}$. It is not taken entry by entry.

### What is reported

For every step: the loss **before** the step, $f(W_{t-1})$, and the size of the direction, $\|D_t\|$. After the last step: $f(W_T)$, and the first and the last row of $W_T$.

### Your task

**Write three functions**, each used by the next:

- `inverse_fourth_root(M)` returns $M^{-1/4}$.
- `direction(grads, eps)` gets the list $G_1, \dots, G_t$ and returns $D_t$.
- `train(A, Y, eta, eps, T)` returns the list of `(loss, size)` pairs, the final loss and $W_T$.

Look at the limits before you build $L$. The program around them reads the cases and prints the report.
