Decide whether some right-and-down path through a grid of brackets reads as a balanced string.

The grid has `m` rows and `n` columns. Every stall shows one sign. At `(` a volunteer **picks up** one empty basket. At `)` she **gives back** one basket.

She starts at the top-left stall with no basket and walks to the bottom-right stall. Each step goes **one stall right or one stall down**. She acts on every stall she stands on, including the first and the last.

A walk is good if she never has to give back a basket she does not have, and she ends with **no basket**. **Is there a good walk?**

Each test has `t` grounds. Write the function `balancedPath(grid)` (in Python and C: `balanced_path`) that answers one ground.
