`n` frames are in order, and frame `i` has `a_i` units of light. Cut them into **exactly `k` batches**: each batch is a block of neighbouring frames, every frame is in one batch, and no batch is empty.

In every batch the **single brightest frame is thrown away**; if several share the largest value, only one is thrown away. The **quality** of a batch is the total light of the frames that remain.

**Choose the cuts so that the smallest quality among the `k` batches is as large as possible, and report that quality.**

Write the function `bestWorstQuality(k, a)` (in Python and C: `best_worst_quality`) that returns it.
