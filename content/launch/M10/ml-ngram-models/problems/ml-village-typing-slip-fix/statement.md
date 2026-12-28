A bus conductor types the villages of a route on a small phone, and slips happen. `ranpur` may mean `rampur`, `raipur` or `ranipur`: only the villages around it can tell. Old routes say which village usually follows which.

`vocab` holds the `V` right names, with ids `0` to `V - 1`. `step` is a table of whole numbers of shape `(V + 1, V + 1)`: `step[a, b]` is the cost of going from village `a` to village `b`, small when it is common. Row `V` is the start of a route and column `V` its end. `typed` holds the `n` names as they were typed.

The **slips** between two names are counted by the ready function `slips(typed, vocab)`, which returns an int array of shape `(n, V)`. A slip is one letter too many, one letter missing, one wrong letter, or two neighbouring letters in the wrong order. With $D_{ij}$ for the first $i$ letters of $x$ and the first $j$ letters of $y$, $D_{i0} = i$, $D_{0j} = j$, and otherwise $D_{ij}$ is the smallest of

- $D_{i-1,j} + 1$ and $D_{i,j-1} + 1$;
- $D_{i-1,j-1}$, plus 1 if $x_i \ne y_j$;
- $D_{i-2,j-2} + 1$, only if $i, j \ge 2$ and $x_i = y_{j-1}$ and $x_{i-1} = y_j$.

For each typed name the **candidates** are the villages at most `far` slips away. If there is none, the candidates are the villages with the fewest slips, all of them.

A route $r_1, \dots, r_n$ picks one candidate for each typed name, and the same village may come again. With $s_i$ the slips between typed name $i$ and village $r_i$, and `slip` the price of one slip, its cost is

$$\text{step}(V, r_1) + \sum_{i=2}^{n} \text{step}(r_{i-1}, r_i) + \text{step}(r_n, V) + \text{slip} \cdot \sum_{i=1}^{n} s_i$$

**Write `fix_route(vocab, step, typed, slip, far)`.** Return the ids of the cheapest route and its cost. If several routes cost the same, take the one with the smaller id at the **first** place where they differ.

The program around your function reads the cases and prints the results.
