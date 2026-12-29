Correct a route of mistyped village names: pick the cheapest sequence of right names, using both the typing slips and which village usually follows which.

- `vocab`: the `V` right names, ids `0` to `V - 1`.
- `step`: whole numbers, shape `(V + 1, V + 1)`. `step[a, b]` is the cost of going from village `a` to village `b`, small when it is common. Row `V` is the start of a route and column `V` its end.
- `typed`: the `n` names as they were typed.

The **slips** between two names are counted by the ready function `slips(typed, vocab)`, which returns an int array of shape `(n, V)`. A slip is one letter too many, one letter missing, one wrong letter, or two neighbouring letters in the wrong order. With $D_{ij}$ for the first $i$ letters of $x$ and the first $j$ letters of $y$, $D_{i0} = i$, $D_{0j} = j$, and otherwise $D_{ij}$ is the smallest of

- $D_{i-1,j} + 1$ and $D_{i,j-1} + 1$;
- $D_{i-1,j-1}$, plus 1 if $x_i \ne y_j$;
- $D_{i-2,j-2} + 1$, only if $i, j \ge 2$ and $x_i = y_{j-1}$ and $x_{i-1} = y_j$.

For each typed name the **candidates** are the villages at most `far` slips away. If there is none, the candidates are all the villages with the fewest slips.

A route $r_1, \dots, r_n$ picks one candidate for each typed name; a village may repeat. With $s_i$ the slips between typed name $i$ and village $r_i$, and `slip` the price of one slip, its cost is

$$\text{step}(V, r_1) + \sum_{i=2}^{n} \text{step}(r_{i-1}, r_i) + \text{step}(r_n, V) + \text{slip} \cdot \sum_{i=1}^{n} s_i$$

**Write `fix_route(vocab, step, typed, slip, far)`.** Return the ids of the cheapest route and its cost. If several routes cost the same, take the one with the smaller id at the **first** place where they differ.

The program around your function reads the cases and prints the results.
