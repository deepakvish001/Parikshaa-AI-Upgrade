A parcel company has `n` photos of boxes with no labels. A model has already put them in order, from the box that looks least damaged to the one that looks most damaged. Everybody trusts this **order**: the true labels are first all 0 (fine) and then all 1 (damaged). Nobody knows where the change is. It may be anywhere, so the labels may also be all 0 or all 1.

To learn the label of photo `i`, a worker must visit the box, and this costs `cost[i]` rupees. You choose one photo, hear its label, then choose the next with that in mind, and go on until the label of **every** photo is certain.

A plan has a **worst bill**: the most it can cost, over all places where the change can be. A good plan makes this worst bill as small as possible.

**Write `cheapest_search(cost)`.** `cost` is a 1-D integer array of length `n`, in the order of the photos. Return two whole numbers: the smallest possible worst bill, and the photo (counted from 0) to ask about **first** in a plan that reaches it. If several first photos can reach it, return the **smallest** number. Do not change the input.

The program around your function reads the cases and prints the results.
