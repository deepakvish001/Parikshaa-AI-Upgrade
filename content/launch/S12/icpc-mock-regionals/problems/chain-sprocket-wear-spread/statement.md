**Count the sprocket sizes from `lo` to `hi` teeth that are good.**

- A closed chain has `L` links and runs on a sprocket (a toothed wheel) with `t` teeth. Each tooth takes one link.
- At the start a marked tooth holds link `0`. After every full turn of the sprocket, the marked tooth holds the link that is `t` places further along the chain.
- A sprocket is **good** if the marked tooth, over all the turns, meets **at least `k` different links**.
- There is one sprocket of every size from `lo` to `hi`.

Write the function `countCogs(L, k, lo, hi)` (in Python and C: `count_cogs`) that returns this number.
