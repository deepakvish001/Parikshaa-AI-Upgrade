A draft model does not have to bet on one line of guesses. It can offer a **tree**: several candidates for the next token, under each of them several candidates for the one after, and so on. The big model checks the whole tree in one call and follows it down from the root as long as one of the children is right.

The root is the text we already have; it is not a guess. Every node can have up to `B` children, one for each rank. The child of rank `i` is the right next token with chance `r[i - 1]`, **if its parent was right**, at every node of the tree alike. At most one child of a node is right. The chances fall with the rank and their sum is at most 1.

A tree may leave out any ranks at any node, but a node needs its parent. The big model always adds one token of its own, so

$$\text{tokens} = 1 + \text{the expected number of right nodes in the tree}$$

$$\text{time} = 1 + c \cdot \text{depth} + v \cdot \text{nodes}$$

`nodes` counts the guesses, without the root. `depth` is the level of the deepest node: a child of the root is at level 1, and the tree without guesses has depth 0. The draft model needs one step for each level, which is why depth costs time.

**Write `best_tree(r, N, D, c, v)`.** Among all trees with at most `N` nodes and depth at most `D`, find the largest tokens divided by time. Return this speed, the number of nodes and the depth of the tree. Speeds within `1e-9` of the largest count as equal to it: among those trees take the **fewest nodes**, then the **smallest depth**, and return that tree's own speed. Do not change the inputs.

All numbers are given; nothing is timed on a real machine.
