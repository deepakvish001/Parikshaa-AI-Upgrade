A city wants to number its tea **markets**. A market can be a long winding street, so its shape is not known before.

Two stalls are **close** when their straight distance is **at most** `reach`. A stall is close to itself too.

- A stall is **busy** when at least `crowd` stalls are close to it, itself included.
- Two busy stalls that are close are in the same market, and so are busy stalls joined by a chain of such steps.
- A stall that is not busy but is close to some busy stall joins the market of its **nearest** busy stall. If several are equally near, the one with the smallest index counts. It never joins two markets together.
- Every other stall is alone and gets `-1`.

Markets are numbered `0, 1, 2, ...` by the smallest index of a **busy** stall in them.

**Write `market_labels(xy, reach, crowd)`.** `xy` is an integer array of shape `(n, 2)`. Return the number of markets and an integer array with the label of every stall. Do not change `xy`.

With 8000 stalls there are 64 million pairs, and the memory limit is 512 MB: one table with a whole number for every pair already fills it.

The program around your function reads the cases and prints the results.
