A town has `m` shops. A model of who sends customers to whom keeps a grid with one row and one column for each shop:

$$G = A \, X \, B \, X^\top C$$

The **trace** of a square matrix is the sum of its diagonal, from the top left to the bottom right. Here $\text{tr}(G)$ adds, for every shop, the customers it sends to itself. The table `X` is what the model learns, so we also want to know how the trace changes with each entry of `X`.

**Write `trace_and_slope(A, X, B, C)`.** The shapes are `A` `(m, n)`, `X` `(n, p)`, `B` `(p, p)` and `C` `(n, m)`. None of them has to be symmetric. Return two things:

- the number $\text{tr}(A X B X^\top C)$;
- an array of shape `(n, p)` whose entry in row $i$ and column $j$ is the derivative of that number with respect to $X_{ij}$.

There can be 20000 shops, and then `G` has 400 million entries: more than the memory you have. The numbers `n` and `p` are small. Do not change the inputs. The program around your function reads the cases and prints the results.
