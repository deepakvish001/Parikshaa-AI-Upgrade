`n` mountain villages are joined by `m` foot tracks. Some tracks are already **one-way**: they can be walked from `u` to `v` only. The others are **two-way**.

For the yatra, the district must give every two-way track **one direction**, from one of its ends to the other. It may choose each direction freely. One-way tracks stay as they are.

After that, a **circle** is a largest possible set of villages in which a pilgrim can walk from each village to every other. The walk may pass through any village. A village that is in no such set with another village is a circle of its own.

The district wants as **few circles** as possible.

**Find the smallest possible number of circles, and the largest number of villages that one circle can have.**

Write the function `yatraPlan(n, tracks)` (in Python and C: `yatra_plan`) that returns these two numbers.
