A network has `L` layers in a fixed order. It is cut into groups of neighbouring layers, and each group goes to a shed of its own; the sheds stand in a line. Every group has at least one layer, and there are at most `most` sheds.

- Layer `i` needs `time[i]` seconds for one parcel and `memory[i]` units of space. The layers of one shed may need at most `limit` units together.
- If the line is cut right after layer `i`, both sheds at that cut lose `belt[i]` seconds for every parcel: the one before it to load the belt, the one after it to unload. The last value of `belt` belongs to no cut and is always 0.
- So a shed needs for one parcel the times of its layers, plus the belt time of the cut before it and of the cut after it, where there is one.

All belts move together, on one common beat. The beat is as long as the time of the slowest shed. In each beat every parcel moves on by one shed. An order of `m` parcels through `k` sheds with beat $B$ is therefore finished after

$$(m + k - 1) \cdot B$$

seconds. More sheds may shorten the beat, but they make the line longer, and each cut costs time too.

Many orders of different size are waiting, and the line may be cut anew for each.

**Write `sheds_for_orders(time, memory, belt, limit, most, orders)`.** The first three are 1-D integer arrays of length `L`, `orders` is a 1-D integer array with the size `m` of each order. For every order return the number of sheds and the finish time of the best cutting. If several numbers of sheds give the same smallest time, take the **fewest** sheds. If no cutting fits the memory limit, return 0 sheds and time −1 for every order. Do not change the inputs.

The program around your function reads the cases and prints the results.
