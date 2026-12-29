Move wished amounts to the closest legal ones, under a box, a zero signed sum and a total cap.

Family $i$ is a **giver** ($y_i = 1$) or a **taker** ($y_i = -1$) and wishes to move $v_i$ quintals; the wish may exceed its limit $C_i$ or be below 0. The real amounts $a_i$ must satisfy:

- $0 \le a_i \le C_i$
- what is given is what is taken: $\sum_{i=1}^{n} y_i\,a_i = 0$
- the scale handles only $B$ quintals, given and taken together: $\sum_{i=1}^{n} a_i \le B$

With its own weight $c_i > 0$ per family, make the total annoyance smallest:

$$\frac{1}{2}\sum_{i=1}^{n} c_i\,(a_i - v_i)^2$$

**Write `settle(v, c, C, y, B)`.** The first four are 1-D arrays of length `n`, and `B` is a number. **Return the array of the best amounts.** There is always exactly one best answer. Do not change the inputs.

`n` can be 40000, so work that grows like $n^2$ is too slow. A step-by-step method that only comes near the answer must come within `0.000001` for every family.
