Ink powder lies in small heaps along a table. Heap $i$ is at position $x_i$ and has weight $a_i$. We want it to lie like a second pattern, with weight $b_j$ at position $y_j$. Only **shares** matter: before anything else each side is divided by its own total, so both weigh 1.

A plan says how much powder goes from each $x_i$ to each $y_j$. Call it $T_{ij} \ge 0$. All powder leaves and every target is filled exactly:

$$\sum_{j} T_{ij} = \frac{a_i}{\sum a}, \qquad \sum_{i} T_{ij} = \frac{b_j}{\sum b}$$

Find the least cost of a plan under two different prices:

$$W_1 = \min_{T} \sum_{i,j} T_{ij} \, |x_i - y_j|, \qquad W_2 = \sqrt{\min_{T} \sum_{i,j} T_{ij} \, (x_i - y_j)^2}$$

**Write `shift_cost(x, a, y, b)`.** `x` and `a` have shape `(n,)`, `y` and `b` have shape `(m,)`. Positions are floats, in any order, and the same position may appear several times. Weights are whole numbers; a weight may be 0, but each side has a total above 0. Return $W_1$ and $W_2$. Do not change the inputs.

The program around your function reads the cases and prints the results.
