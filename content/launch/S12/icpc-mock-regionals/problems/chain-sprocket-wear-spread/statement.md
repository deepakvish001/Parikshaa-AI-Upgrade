Farhan runs a bicycle workshop in the port town. A closed chain has `L` links, and it runs on a sprocket (a toothed wheel) with `t` teeth. Each tooth takes one link. At the start a marked tooth holds link `0`. After every full turn of the sprocket, the marked tooth holds the link that is `t` places further along the chain.

A sprocket is **good** if the marked tooth, over all the turns, meets **at least `k` different links**.

Farhan has one sprocket of every size from `lo` to `hi` teeth. **How many of these sizes are good?**

Write the function `countCogs(L, k, lo, hi)` (in Python and C: `count_cogs`) that returns this number.
