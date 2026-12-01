Here is the whole counting pass:

```text
seen = {0: 1}          # the empty prefix, before day 1
pre = 0, count = 0
for each value x, left to right:
    pre += x
    count += seen[pre - k]     # earlier prefixes p with pre - p = k
    seen[pre] += 1             # only then remember this prefix
```

Each earlier prefix equal to `pre - k` marks the start of one stretch that ends today. So `seen[pre - k]` is the number of good stretches ending at today. Adding it for every day counts every good stretch once, at its right end.

Why look up before adding? If you add first and k = 0, today's prefix finds itself, and you count an empty stretch. With look first, the map holds only prefixes from before today.

The cost is n lookups and n inserts: O(n) time on average, O(n) memory. The brute force tries all n·(n + 1)/2 stretches.

**How big can the count be?** If all n values are 0 and k = 0, every stretch counts: n·(n + 1)/2. For n = 10^5 that is 5000050000, more than 2147483647. Keep `count` in `long long` or `long`. The prefix needs 64 bits too: 2·10^5 values of 10^9 add up to 2·10^14.

**Worked example 1** runs the tea stall data 3 ways: the brute force, the window and the prefix + map. The brute force and the map both say 7. The window says 1. The program also lists the 7 stretches, so you can check a few by hand: 1..5 is `5 - 2 + 3 - 3 + 2 = 5`, and 3..7 is `3 - 3 + 2 + 4 - 1 = 5`.

> **Note:** The map stores prefixes, not values. A value can repeat with no effect; a repeated prefix is what makes a stretch.
