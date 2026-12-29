**Find each milk kind's share among new winter cans, and every can's kind**, from labelled summer cans.

**Write `read_new_season(rows, kind, later, k)`.** `rows` `(n, d)` floats, `kind` whole numbers 1 to `k`, `later` `(m, d)`. Return `k` shares for kinds 1 to `k` (none negative, sum 1 up to 0.01) and `m` whole numbers from 1 to `k`. Cases are independent. Any method is welcome.

About the data:

- A kind gives the same readings and scatter in winter as in summer, but kinds overlap: many cans could be two or three kinds.
- Each kind has its own scatter and its own way meters move together.
- In summer one kind filled about half or more, the rarest often only a few dozen. In winter the mix differs; a summer kind may be missing completely.
- A meter may be broken and show one number always.

With true kind $c_i$, yours $\hat{c}_i$, true share $q_j$, yours $\hat{q}_j$:

$$\text{right} = \frac{100}{m}\sum_{i=1}^{m}[\hat{c}_i = c_i] \qquad \text{miss} = \frac{100}{2}\sum_{j=1}^{k}|\hat{q}_j - q_j|$$

$[\ldots]$ is 1 if true and 0 when not. Accepted when mean `right` is **at least** the first bar and mean `miss` **at most** the second, both in the file's first line: 74 and 5 for large files, 74 and 5 to 9 for most small ones; the tiniest ask less.
