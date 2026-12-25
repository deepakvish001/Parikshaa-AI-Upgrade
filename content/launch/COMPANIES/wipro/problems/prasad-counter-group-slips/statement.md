At the prasad counter, the line is a line of **slips**, not of people. Each slip belongs to one group (a family or a tour bus) and has `k` name lines.

People are numbered `1, 2, 3, ...` in the order they arrive. Two things happen:

- `J g`: the next person, of group `g`, arrives. Look at the **newest** slip of group `g`. If that slip is **still in the line** and **has an unused name line**, the person writes on it and keeps its place in the line. Otherwise the person starts a new slip of group `g` at the **back** of the line.
- `S`: the counter serves one person from the **front** slip: the one who wrote on it first among those not yet served. If nobody is waiting, nothing happens.

A slip leaves the line as soon as everyone written on it is served. A name line stays used after its person is served, so a slip takes at most `k` names in all.

**For every `S`, print the number of the person served, or `-1` if nobody is waiting.**

Write the class `SlipLine` with `join(g)` and `serve()`.
