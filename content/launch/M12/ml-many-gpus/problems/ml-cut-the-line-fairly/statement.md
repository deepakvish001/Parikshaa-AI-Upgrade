Cut `L` layers into neighbouring groups, one per machine (**shed**) in a line, so that an order of `m` parcels finishes earliest.

Every group has at least one layer, and there are at most `most` sheds.

- Layer `i` needs `time[i]` seconds for one parcel and `memory[i]` units of space. The layers of one shed may need at most `limit` units together.
- If the line is cut right after layer `i`, both sheds at that cut lose `belt[i]` seconds for every parcel: the one before it to load the belt, the one after it to unload. The last value of `belt` is always 0.
- So a shed needs for one parcel the times of its layers, plus the belt time of the cut before it and of the cut after it, where there is one.

All belts move together on one beat, as long as the time of the slowest shed. In each beat every parcel moves on by one shed. An order of `m` parcels through `k` sheds with beat $B$ is finished after

$$(m + k - 1) \cdot B$$

seconds. The line may be cut anew for each order.

**Write `sheds_for_orders(time, memory, belt, limit, most, orders)`.** The first three are 1-D integer arrays of length `L`, `orders` is a 1-D integer array with the size `m` of each order. For every order return the number of sheds and the finish time of the best cutting. If several numbers of sheds give the same smallest time, take the **fewest** sheds. If no cutting fits the memory limit, return 0 sheds and time −1 for every order. Do not change the inputs.

The program around your function reads the cases and prints the results.
