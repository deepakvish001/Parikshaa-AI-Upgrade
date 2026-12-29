Add up the wagon weights of a feed in which some weights arrive as text, and list the wagons above a limit.

A coal washery pays its freight by weight. Two of the railway's weighbridges got new software, and since then the night job stops with an error.

**Write `weigh(wagons, limit)`.** Each wagon is a dict with `no` and usually `kg`. A weight can be read when it is

- a whole number: `58200`; or
- a text that holds only the digits `0` to `9`, at least one, after you remove all commas and the spaces at both ends: `"58200"`, `" 58,200 "`, `"1,02,400"`.

Everything else **cannot be read**: a missing `kg`, `null`, `""`, `"NA"`, `"58.2 t"`, `"-40"`, digits of another script, and also `true` and `false`.

**Return a dict:**

- `total`: the sum of the weights that can be read, in kg;
- `over`: the `no` of every wagon whose weight is **more than** `limit`;
- `unread`: the `no` of every wagon whose weight cannot be read. A person will weigh these again.
