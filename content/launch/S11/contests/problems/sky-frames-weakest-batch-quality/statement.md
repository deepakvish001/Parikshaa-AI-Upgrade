A survey camera took `n` frames of one patch of sky, one after another. Frame `i` collected `a_i` units of light.

The astronomer cuts the frames into **exactly `k` batches**. Each batch is a block of frames that are next to each other, every frame belongs to one batch, and no batch is empty. A cosmic ray often spoils a frame, so in every batch the **single brightest frame is thrown away**. If several frames share the largest value, only one of them is thrown away. The **quality** of a batch is the total light of the frames that remain.

**Choose the cuts so that the smallest quality among the `k` batches is as large as possible, and report that quality.**

Write the function `bestWorstQuality(k, a)` (in Python and C: `best_worst_quality`) that returns it.
