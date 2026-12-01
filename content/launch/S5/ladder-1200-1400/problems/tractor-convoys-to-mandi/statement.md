In the crushing season, sugarcane tractors drive along a narrow canal road to the mandi near Saharanpur. The mandi gate is at position `D` on the road. At this moment there are `n` tractors on the road: tractor `i` is at position `p` and drives towards the gate at a constant speed `v`.

The road is too narrow to **overtake**. When a faster tractor catches up with a slower one in front, it slows down and drives right behind it. From then on they move together as one **convoy**, at the speed of the slower one. A tractor that catches up with a convoy joins that convoy.

A tractor that catches up with the one in front **exactly at the mandi gate** arrives together with it, so it counts as part of the same convoy. A tractor that would only catch up after the gate does not catch up at all: it arrives later, on its own or with its own convoy.

**Print how many convoys reach the mandi, and how many tractors are in each, in the order they arrive.**

For example, with the gate at 12, a tractor at 10 with speed 1 and a tractor at 8 with speed 4: alone they would arrive at times 2 and 1/2, so the one behind catches up and they arrive together at time 2: one convoy of 2.

Write a function `convoys(D, tractors)` that returns the sizes, the first convoy to arrive first. Arrival times are fractions like `999999999 / 999999998`, and two different times can be closer than a `double` can tell apart: compare them exactly with 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript). There can be 30000 tractors.
