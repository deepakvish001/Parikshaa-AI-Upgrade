Train a weight matrix $W$ (`p` by `q`) with steps in which every direction gets nearly the same say.

Any matrix is a sum of directions, where the $u_i$ are at right angles and of length 1, the $v_i$ too, and the strengths $s_i \ge 0$:

$$X = \sum_i s_i\, u_i v_i^\top$$

One **levelling round** replaces every strength by

$$s_i \leftarrow 1.5\, s_i - 0.5\, s_i^3$$

and keeps all $u_i$, $v_i$. A strength between 0 and 1 climbs towards 1; 0 stays 0.

The memory $M$ starts as zeros. One step with gradient $G$, in order:

- $M \leftarrow \text{beta} \cdot M + G$;
- $X = M / \|M\|_F$ ($\|M\|_F$ is the root of the sum of squared entries); if $M$ is all zeros, so is $X$;
- exactly `rounds` levelling rounds on $X$, giving $Q$;
- $W \leftarrow W - lr \cdot Q$.

Levelling never changes $M$.

**Write `equal_turns(w, grads, steps, lr, beta, rounds)`.** `w` is `(p, q)`, `grads` `(c, p, q)`. Steps count from 0, and step `i` uses `grads[i % c]`. Return the weights after `steps` steps. Do not change the inputs. A layer can have thousands of rows and two columns, or the reverse.
