A village dairy pours `k` kinds of milk: cow, buffalo, goat, mixes. Meters give `d` numbers for every can. In summer the dairy wrote down the kind of `n` cans. Now it is winter, the clerk has left, and `m` new cans came in with their meter numbers only.

**Find the share of each kind among the new cans, and the kind of every new can.**

What the dairy can tell you about its data:

- A kind of milk gives the same readings in winter as in summer, with the same scatter. But the kinds overlap: many cans could be of two or three kinds.
- Each kind has its own scatter, and the meters rise and fall together in a way that differs from kind to kind.
- In summer one kind filled about half of the cans or more, and the rarest one often had only a few dozen. "In winter the herd is another one," says the owner. A summer kind may be missing completely.
- A meter can be broken and show one number all the time.

A file is judged by two numbers, both plain means over its cases. With $c_i$ the true kind of new can $i$, $\hat{c}_i$ yours, $q_j$ the true share of kind $j$ among the `m` new cans and $\hat{q}_j$ yours:

$$\text{right} = \frac{100}{m}\sum_{i=1}^{m}[\hat{c}_i = c_i] \qquad \text{miss} = \frac{100}{2}\sum_{j=1}^{k}|\hat{q}_j - q_j|$$

Here $[\ldots]$ is 1 when the condition holds and 0 when not. The file is accepted when `right` is **at least** the first bar and `miss` **at most** the second. Both bars stand in the first line of the file: 74 and 5 for the large files, 74 and 5 to 9 for most small ones; the tiniest files ask for less.

**Write `read_new_season(rows, kind, later, k)`.** `rows` is an `(n, d)` float array, `kind` holds whole numbers from 1 to `k`, `later` is `(m, d)`. Return two things: `k` shares, for kinds 1 to `k`, none negative, with sum 1 (up to 0.01), and `m` whole numbers from 1 to `k`. The cases have nothing to do with each other. Any method is welcome.
