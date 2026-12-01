A milk tanker has broken down on the Mumbai–Pune expressway. The highway control room in Lonavala sees the expressway as one long straight line. Every point on it has a position in metres: positive to the east of the control room, negative to the west. The tanker stands at position `x`.

There are `n` rescue vans on the expressway, numbered `1` to `n`. Van `i` stands at position `p_i`. Its **distance** to the tanker is `|p_i - x|` metres. Two vans may stand at the same place.

The control room needs `k` vans. It calls them **nearest first**:

- a van with a smaller distance is called before a van with a bigger distance;
- if two vans have the **same distance**, the van with the **smaller number** is called first.

So there is one fixed order of calls, and exactly `k` vans are called.

**Print the number of the `k`-th van that is called, and the total distance that the `k` called vans drive to reach the tanker.**

Write a function `callVans(p, x, k)` (in Python and C: `call_vans`) that returns both numbers.

There can be `10^5` vans. A distance can be `2 · 10^9`, just below `2^31 − 1`, and the total can reach `2 · 10^14`: use 64-bit integers (`long long` in C++ and C, `long` in Java).
