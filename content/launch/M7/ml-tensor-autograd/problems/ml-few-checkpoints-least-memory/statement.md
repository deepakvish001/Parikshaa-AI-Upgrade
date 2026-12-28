A deep network is a chain of layers. Layer after layer makes a sheet of numbers from the one before, and on the way back every one of these sheets is needed again, the last one first. Keeping all of them may not fit in memory. But a sheet that was thrown away can be **made again** from an earlier one that was kept.

The sheets are numbered `0` to `n - 1`, and sheet `i` takes `sizes[i]` places on the shelf. You choose which sheets to **keep**. Sheet `0`, the input, is always kept. The kept sheets cut the chain into **stretches**: a stretch is all the sheets after one kept sheet and before the next kept one, or up to the end of the chain. It may be empty.

- On the way out the kept sheets go on the shelf and stay. The sheets of the **last** stretch stay too, since they are needed at once.
- On the way back the stretches are handled from the last to the first. For a stretch, all its sheets are made again from the kept sheet just before it in the chain, and they lie on the shelf **together**. The kept sheets that come later in the chain are already used and gone; **all the kept sheets that come before the stretch are still there**.

So the shelf needs, for the stretch between the kept sheets $k_j$ and $k_{j+1}$ (or the end $n$):

$$\text{load}_j = \sum_{i \le j} \text{sizes}[k_i] + \sum_{k_j < m < k_{j+1}} \text{sizes}[m]$$

and the **peak** is the largest load over all stretches. Small work memory outside the shelf does not count.

**Write `least_shelf(sizes)`.** `sizes` is a 1-D array of whole numbers. Return three things: the smallest possible peak; how many sheets your choice makes again, that is all sheets not kept and not in the last stretch; and the list of the kept sheets, rising. If several choices reach the smallest peak, any of them is right.
