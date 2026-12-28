The weights of a layer form a matrix $W$ with `p` rows and `q` columns. Its gradient is a matrix too, and a few directions in it are often a hundred times louder than all others. A plain step then changes the layer only along those few. We want a step in which every direction gets nearly the same say.

Any matrix can be written as a sum of directions, where the $u_i$ are at right angles to each other and of length 1, the $v_i$ too, and the strengths $s_i$ are not negative:

$$X = \sum_i s_i\, u_i v_i^\top$$

One **levelling round** replaces every strength by

$$s_i \leftarrow 1.5\, s_i - 0.5\, s_i^3$$

and leaves all $u_i$ and $v_i$ as they are. A strength between 0 and 1 climbs towards 1 in this way, and a strength of 0 stays 0.

The memory $M$ starts as zeros. One training step with the gradient $G$ does, in this order:

- $M \leftarrow \text{beta} \cdot M + G$;
- $X = M / \|M\|_F$, where $\|M\|_F$ is the root of the sum of all squared entries; if $M$ is all zeros, $X$ is all zeros;
- exactly `rounds` levelling rounds on $X$, which give $Q$;
- $W \leftarrow W - lr \cdot Q$.

The levelling never changes $M$ itself.

**Write `equal_turns(w, grads, steps, lr, beta, rounds)`.** `w` has the shape `(p, q)` and `grads` the shape `(c, p, q)`. The steps are numbered from 0, and step `i` uses `grads[i % c]`. Return the weights after `steps` steps. Do not change the inputs.

A layer can have thousands of rows and two columns, or the other way round. The program around your function reads the cases and prints the results.
