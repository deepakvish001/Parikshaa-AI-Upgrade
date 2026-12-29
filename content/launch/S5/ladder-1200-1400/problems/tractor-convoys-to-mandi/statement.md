`n` tractors drive on a narrow road to a gate at position `D`. Tractor `i` is at position `p` and drives towards the gate at constant speed `v`.

No tractor can **overtake**. A faster one that catches up with a slower one in front drives right behind it, and they move as one **convoy** at the slower speed. A tractor that catches up with a convoy joins it. Catching up **exactly at the gate** counts as the same convoy. A tractor that would only catch up after the gate does not catch up at all.

**Print how many convoys reach the gate, and how many tractors are in each, in the order they arrive.**

For example, with the gate at 12, a tractor at 10 with speed 1 and one at 8 with speed 4 would alone arrive at times 2 and 1/2, so they arrive together at time 2: one convoy of 2.

Write a function `convoys(D, tractors)` that returns the sizes, the first to arrive first. Arrival times are fractions like `999999999 / 999999998`, and two different times can be closer than a `double` can tell apart: compare them exactly with 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript). There can be 30000 tractors.
