Compute a contrastive loss that matches bill vectors with ledger-line vectors in both directions, and its slopes.

**Write `partner_loss(A, B, ida, idb, heat)`.**

- `A`: shape `(n, dim)`, one row per bill. `B`: shape `(m, dim)`, one row per ledger line.
- `ida`, `idb`: their purchase numbers. A bill and a line are **partners** when the numbers are equal. A row may have several partners, or none.
- `heat`: the temperature $\tau$.

Compare directions, not lengths:

$$S_{ij} = \frac{A_i \cdot B_j}{\|A_i\| \cdot \|B_j\| \cdot \tau}$$

**Bills look for lines.** For a bill $i$ with at least one partner, let $P_i$ be its set of partners. The softmax is over **all** lines of row $i$, and the cost is the mean over the partners:

$$\ell_i = -\frac{1}{|P_i|} \sum_{j \in P_i} \log \frac{\exp(S_{ij})}{\sum_k \exp(S_{ik})}$$

This direction's loss is the mean over the bills that have a partner. Other bills cost nothing and are not counted, but their vectors stay in the other direction's softmax.

**Lines look for bills.** The same with roles exchanged: the softmax runs over all bills of a column.

The loss is half the sum of the two directions, and 0 if nobody has a partner.

**Return** the loss and two arrays: its slopes for every number of `A` and of `B` **as given**, before their length is taken out. No row is all zeros. $S$ can be as large as 1000. Do not change the inputs.
