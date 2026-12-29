**Write the function `closeDrawer(start, moves)`**, which returns `[left, refused]`: the stamps left at night and the number of refused sales.

The drawer starts with `start` stamps. Moves happen in order. A positive move `m` adds `m` stamps. A negative move `m` asks to sell `-m` stamps. If the drawer holds fewer than that, the **whole sale is refused** and the drawer does not change.

`moves` is **not an array**. It is a sealed register with a single method, `moves.reduce(fn, first)`, which works like the array method. You cannot loop over it or index it.

The program around your function is written for you. It calls `closeDrawer` once for each drawer and prints the result.
