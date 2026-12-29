Photos are sorted so the true labels are all 0 (fine) then all 1 (damaged). Find the change point with the smallest worst-case labelling cost.

**Write `cheapest_search(cost)`.** `cost` is a 1-D integer array of length `n`, in photo order: asking the label of photo `i` costs `cost[i]` rupees. Nobody knows where the change is; the labels may also be all 0 or all 1.

You ask one photo, hear its label, then choose the next with that in mind, until the label of **every** photo is certain. A plan's **worst bill** is its largest cost over all places the change can be.

**Return two whole numbers:** the smallest possible worst bill, and the photo (from 0) to ask **first** in a plan that reaches it. If several first photos reach it, return the **smallest**. Do not change the input.
