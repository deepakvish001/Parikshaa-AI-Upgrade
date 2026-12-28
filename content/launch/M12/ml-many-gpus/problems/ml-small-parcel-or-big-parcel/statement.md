Each of `k` sheds holds its own table of `S` MB. All tables have the same shape. At the end every shed must hold the **sum** of all of them. There are two ways to do it.

Sending a parcel of `x` MB from one shed to another takes `a + x / B` ms: `a` to start the belt, then `B` MB each ms. Adding a parcel of `x` MB to what a shed has takes `c · x` ms more. Different pairs of sheds can work at the same time. A round ends when all its parcels have arrived and, where needed, have been added. Then the next round starts.

**The knock-out way.** In each round the sheds still in play pair up. One of a pair sends all it has, `S` MB, to the other, which adds it; the sender is then out. If the number in play is odd, one shed waits and stays in. This goes on until one shed holds the full sum. Then the sum goes back out: in each round every shed that already has it sends all `S` MB to one shed that has not, until all have it. Nothing is added on the way back.

**The circle way.** The sheds stand in a circle and each table is cut into `k` equal pieces of `S / k` MB. In every round each shed sends one piece to the next shed. In the first `k - 1` rounds the piece that arrives is added; in the `k - 1` rounds after that it is only put in place.

**Write `belt_times(k, a, B, c, sizes)`.** `sizes` is a 1-D float array of values of `S`. Return the time of the knock-out way for each size, the time of the circle way for each size, both as arrays, and the **switch size**: the smallest `S ≥ 0` at which the two ways take the same time. With `k = 1` nothing is sent, so both times and the switch size are 0. A table with `S = 0` still sends its parcels, and each still costs `a`.

Work it out on paper first. `k` can be large, and there can be many sizes.
