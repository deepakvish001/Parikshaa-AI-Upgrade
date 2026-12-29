A coal washery pays its freight by weight. Its night job adds up the wagon weights in the railway's feed and lists the wagons above the limit. The railway put new software on two of its five weighbridges. Since then some weights arrive as text, and the night job stops with an error.

**Write `weigh(wagons, limit)`.** Each wagon is a dict with `no` and usually `kg`. A weight can be read when it is

- a whole number, as before: `58200`; or
- a text that holds only the digits `0` to `9`, at least one, after you remove all commas and the spaces at both ends: `"58200"`, `" 58,200 "`, `"1,02,400"`.

Everything else **cannot be read**: a missing `kg`, `null`, `""`, `"NA"`, `"58.2 t"`, `"-40"`, digits of another script, and also `true` and `false`, which one weighbridge sends when its sensor is off.

Return a dict:

- `total`: the sum of the weights that can be read, in kg;
- `over`: the `no` of every wagon whose weight is **more than** `limit`;
- `unread`: the `no` of every wagon whose weight cannot be read. A person will weigh these again, so none may be lost.
