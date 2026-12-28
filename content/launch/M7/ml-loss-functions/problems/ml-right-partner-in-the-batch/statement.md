A shop wants to match photos of bills with lines of its ledger. One model turns each bill into a row of `A`, another turns each ledger line into a row of `B`. A bill and a line are **partners** when their purchase numbers are equal. One bill can have several lines, a line can have several bills, and some have no partner in the batch.

First the direction of the vectors is compared, not their length, with a temperature $\tau$ (`heat`):

$$S_{ij} = \frac{A_i \cdot B_j}{\|A_i\| \cdot \|B_j\| \cdot \tau}$$

**Bills look for lines.** For a bill $i$ with at least one partner let $P_i$ be the set of its partners. With the softmax taken over **all** lines of row $i$, its cost is the mean over its partners:

$$\ell_i = -\frac{1}{|P_i|} \sum_{j \in P_i} \log \frac{\exp(S_{ij})}{\sum_k \exp(S_{ik})}$$

The loss of this direction is the mean over the bills that have a partner. Bills without one cost nothing and are not counted, though their vectors stay in the other direction's softmax.

**Lines look for bills.** The same with the roles exchanged: the softmax runs over all bills of a column.

The loss is half the sum of the two directions, and 0 if nobody has a partner.

**Write `partner_loss(A, B, ida, idb, heat)`.** `A` has the shape `(n, dim)`, `B` the shape `(m, dim)`, `ida` and `idb` hold the purchase numbers. Return the loss and two arrays, the slopes of the loss for every number of `A` and of `B` **as given**, before their length is taken out. No row is all zeros. $S$ can be as large as 1000. Do not change the inputs.
