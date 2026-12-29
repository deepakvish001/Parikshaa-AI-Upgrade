Number the tea **markets** of a city with density clustering, so that markets of any shape are found.

Two stalls are **close** when their straight distance is **at most** `reach`; a stall is close to itself.

- A stall is **busy** when at least `crowd` stalls are close to it, itself included.
- Two close busy stalls are in the same market, and so are busy stalls joined by a chain of such steps.
- A stall that is not busy but is close to a busy stall joins the market of its **nearest** busy stall (tie: smallest index). It never joins two markets together.
- Every other stall gets `-1`.

Markets are numbered `0, 1, 2, ...` by the smallest index of a **busy** stall in them.

**Write `market_labels(xy, reach, crowd)`.** `xy` is an integer array of shape `(n, 2)`. **Return the number of markets and an integer array** with every stall's label. Do not change `xy`.

With 8000 stalls there are 64 million pairs and 512 MB of memory: one table with a whole number for every pair already fills it.
