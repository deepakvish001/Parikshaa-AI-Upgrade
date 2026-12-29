Give every two-way track a direction so that the number of mutually reachable groups is as small as possible.

`n` villages are joined by `m` tracks. Some are already **one-way**, from `u` to `v` only. The others are **two-way**.

Every two-way track must get **one direction**, chosen freely. One-way tracks stay as they are.

A **circle** is then a largest possible set of villages in which you can walk from each village to every other. The walk may pass through any village. A village in no such set with another village is a circle of its own.

**Return the smallest possible number of circles, and the largest number of villages that one circle can have.**

Write the function `yatraPlan(n, tracks)` (in Python and C: `yatra_plan`).
