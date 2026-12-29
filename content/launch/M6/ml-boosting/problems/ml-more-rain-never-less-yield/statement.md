Grow a tree in which, for chosen features, raising the feature (others fixed) **never lowers the answer**, for any input at all.

You get `x` of shape `(n, d)`, and per row a slope `g` and bend `h` (whole numbers, `h` at least 1). `up[j]` is 1 when the answer may never fall as feature `j` rises. A group with sums $G$, $H$ that answers $w$ has this loss, with $\lambda$ = `lam`:

$$L(w) = G \cdot w + \frac{1}{2} (H + \lambda) \cdot w^2$$

Every node has an **allowed range** $[\text{lo}, \text{hi}]$; the root has $-\infty$ to $\infty$. A group takes the allowed value with the smallest loss. Grow from the root:

- A cut of feature $j$ at $c$ sends a row left when $x_j \le c$. Cuts tried are halfway between neighbouring different values of the feature in the node.
- The gain is the node's loss minus the losses of its two sides, each with its own best value **inside the node's range**.
- If `up[j]` is 1, a cut whose left value is larger than its right value is forbidden.
- Take the largest gain. Gains closer than `1e-9` are equal: smallest feature, then smallest $c$. If it is not above `gamma` (by more than `1e-9`), or the node is at depth `depth` (root is 0), the node is a leaf with its best allowed value.
- After a cut with `up[j] = 1`, let $m$ be the middle of the left and right values: the left child has $[\text{lo}, m]$ and the right $[m, \text{hi}]$. After other cuts both keep $[\text{lo}, \text{hi}]$.

**Write `rising_tree(x, g, h, up, lam, gamma, depth, new_x)`.** **Return the number of leaves and a 1-D array** with the answer for each row of `new_x`. Do not change the inputs.
