A model reads a very long text in short segments. Plain attention sees only the current segment; everything older must fit in a memory of fixed size. Build it from the section below, written for this problem.

### Setup

There are $H$ heads that work alone, each with its own memory. Head $h$ has queries $Q$ and keys $K$ of shape `(n, d)` and values $V$ of shape `(n, m)`, one row per token. The tokens are cut into segments of $L$ tokens in order; the last one may be shorter. Below, $Q$, $K$ and $V$ hold only the rows of the current segment $s = 1, 2, \ldots$

The memory is a matrix $M$ of shape `(d, m)` and a vector $z$ of length $d$, both all 0 at the start: $M_0 = 0$, $z_0 = 0$. The feature map acts entry by entry:

$$\sigma(x) = \text{ELU}(x) + 1$$

so it is $x + 1$ for $x > 0$ and $e^x$ for $x \le 0$, always positive.

### Method

**Local part.** Usual scaled attention inside the segment. A token sees itself and the tokens before it in the same segment, nothing else. With $S = Q K^\top / \sqrt d$ and the softmax taken over the tokens it sees,

$$A_{\text{local}} = \text{softmax}(S) \cdot V$$

**Reading.** The segment asks the memory left by the segments **before** it. For the row $q$ of one token,

$$\text{recall}(q) = \frac{\sigma(q) \cdot M_{s-1}}{\sigma(q) \cdot z_{s-1}}$$

The top is a row of $m$ numbers, the bottom one number. In the first segment the memory is empty, and the recall is defined as all 0.

**Mixing.** Every head has one learned number $\beta$. With $g = 1 / (1 + e^{-\beta})$,

$$A = g \cdot A_{\text{memory}} + (1 - g) \cdot A_{\text{local}}$$

where the rows of $A_{\text{memory}}$ are the recalls of the queries. The gate is used in the first segment too, where the memory part is 0.

**Writing.** After reading, the segment is stored. The memory first checks what it would already answer for the segment's own **keys**, and stores only the difference:

$$M_s = M_{s-1} + \sigma(K)^\top \cdot (V - \text{recall}(K)), \qquad z_s = z_{s-1} + \sum_{t} \sigma(K_t)$$

The recall here also uses $M_{s-1}$ and $z_{s-1}$, with 0 for the empty memory, and the sum runs over the tokens of the segment. $z$ grows by the full sum, whatever was already known.

### What is reported

For each head the size of every write, which is the root of the sum of squares of $M_s - M_{s-1}$; the last $z$; and $A$ for all tokens.

**Write three functions.** `recall(x, M, z)` takes rows `x` of shape `(r, d)` and returns shape `(r, m)`. `local(Q, K, V)` returns the local part of one segment. `infini(Q, K, V, beta, L)` gets arrays of shapes `(H, n, d)`, `(H, n, d)`, `(H, n, m)` and `(H,)`; it returns the write sizes, shape `(H, number of segments)`, the last $z$, shape `(H, d)`, and $A$, shape `(H, n, m)`. Do not change the inputs.
