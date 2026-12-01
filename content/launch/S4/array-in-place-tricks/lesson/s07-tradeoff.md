"Can you do it in O(1) extra space?" is a common follow-up. A good answer names the price, not only the trick:

1. **What counts as extra.** The input array is not extra, and the output usually is not either. A few variables are O(1). If unsure, ask.
2. **What you give up.** Cyclic sort and marking **write into the input**. Restore it with 1 more pass, or work on a copy, which is O(n) again. Floyd and the majority vote only read.
3. **What the input must look like.** Index as hash needs values in a known range, like 1 to n. Sign marking needs positive values. Offset marking needs room for about n · n. The majority vote needs a verify pass, or a promise that a majority exists.
4. **What it costs in time.** Still O(n), but often 2 passes and a bigger constant than a hash set.

A model answer: "A hash set gives O(n) time and O(n) space. The values are 1 to n, so I can use the array as its own hash: O(n) time and O(1) extra space. It changes the input, so I will restore it at the end, or copy it first if writing is not allowed."

About judges: a judge cannot see your extra O(n) memory while it fits the limit, often 256 MB. So in contests, use a counting array unless memory is tight, like 3 · 10^6 values of `int` (12 MB) under a 16 MB limit. In interviews, the trade-off talk is the point.

> **Note:** Never claim O(1) space for a recursive solution without counting its call stack.
