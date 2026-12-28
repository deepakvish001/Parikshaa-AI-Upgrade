A farm office wants a tree for the yield of a field that no farmer can laugh at: for some features, such as rain, **raising the feature while all others stay the same must never lower the answer**, for any field at all, not only for the fields in the table.

You get the table `x` of shape `(n, d)`, and for each row a slope `g` and a bend `h` (whole numbers, `h` at least 1). `up[j]` is 1 when the answer may never fall as feature `j` rises. A group of rows with sums $G$ and $H$ of `g` and `h` that answers $w$ has the loss below, where $\lambda$ is `lam`, a number that keeps $w$ small:

$$L(w) = G \cdot w + \frac{1}{2} (H + \lambda) \cdot w^2$$

Every node also has an **allowed range** $[\text{lo}, \text{hi}]$; for the root it is $-\infty$ to $\infty$. Among the allowed values a group takes the one with the smallest loss. Grow the tree from the root:

- A cut of feature $j$ at $c$ sends a row left when $x_j \le c$. The cuts tried are the halfway points between neighbouring different values of the feature in this node.
- The gain of a cut is the loss of the node minus the losses of its two sides, each of the three groups with its own best value **inside the node's range**.
- If `up[j]` is 1, a cut whose left value is larger than its right value is forbidden.
- Take the cut with the largest gain. Gains closer than `1e-9` count as equal: then the smallest feature, then the smallest $c$. If the largest gain is not above `gamma` (by more than `1e-9`), or the node is at depth `depth` (the root is at depth 0), the node is a leaf with its best allowed value.
- After a cut on a feature with `up[j] = 1`, let $m$ be the middle of the left and right values: the left child has the range $[\text{lo}, m]$ and the right child $[m, \text{hi}]$. After any other cut both children keep $[\text{lo}, \text{hi}]$.

**Write `rising_tree(x, g, h, up, lam, gamma, depth, new_x)`.** Return the number of leaves and a 1-D array with the answer for each row of `new_x`. Do not change the inputs.
