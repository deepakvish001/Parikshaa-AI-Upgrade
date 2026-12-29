Choose which layer outputs to keep in a chain so that the peak memory of the backward pass is as small as possible.

The outputs (sheets) are numbered `0` to `n - 1`, and sheet `i` takes `sizes[i]` places in memory. You choose which sheets to **keep**. Sheet `0`, the input, is always kept. A **stretch** is all the sheets after one kept sheet and before the next kept one, or up to the end. It may be empty.

- Forward, the kept sheets are stored and stay. The sheets of the **last** stretch stay too.
- Backward, the stretches are handled from last to first. All sheets of a stretch are recomputed from the kept sheet just before it and are in memory **together**. Kept sheets later in the chain are gone; **all kept sheets before the stretch are still there**.

So for the stretch between kept sheets $k_j$ and $k_{j+1}$ (or the end $n$):

$$\text{load}_j = \sum_{i \le j} \text{sizes}[k_i] + \sum_{k_j < m < k_{j+1}} \text{sizes}[m]$$

The **peak** is the largest load. Small work memory outside this does not count.

**Write `least_shelf(sizes)`.** `sizes` is a 1-D array of whole numbers. Return three things: the smallest possible peak; how many sheets your choice recomputes (all sheets not kept and not in the last stretch); and the rising list of kept sheets. If several choices reach the smallest peak, any of them is right.
