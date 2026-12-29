Compare two ways to sum `k` machines' (**sheds**) tables of `S` MB, so each ends with the **sum**.

Sending `x` MB between sheds takes `a + x / B` ms. Adding an `x` MB parcel takes `c · x` ms more. Different pairs work at once; a round ends when all parcels have arrived and been added where needed.

**Knock-out.** Sheds still in play pair up each round; one sends all `S` MB to the other, which adds it, and leaves. With an odd number one waits. When one shed holds the full sum, it goes back out: each round every shed that has it sends all `S` MB to one that has not. Nothing is added then.

**Circle.** Sheds stand in a circle, tables cut into `k` pieces of `S / k` MB; each round every shed sends one piece to the next. The first `k - 1` rounds add the arriving piece; the next `k - 1` only put it in place.

**Write `belt_times(k, a, B, c, sizes)`.** `sizes` is a 1-D float array of values of `S`. Return the knock-out time and the circle time per size (arrays), and the **switch size**, the smallest `S ≥ 0` where both take equal time. With `k = 1` nothing is sent: all 0. A table with `S = 0` still sends parcels, each costing `a`. `k` and the number of sizes can be large; work it out on paper first.
