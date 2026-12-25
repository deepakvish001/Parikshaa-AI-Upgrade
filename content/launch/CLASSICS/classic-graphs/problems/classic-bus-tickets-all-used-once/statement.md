Meena has a bundle of `n` bus tickets. Each ticket is good for one ride in one direction, from one stop to another. She starts at the stop named `depot` and wants to use **every ticket exactly once**, one ride after another. She may visit a stop many times. Two tickets can be exactly the same, and each of them must be used.

**Find the journey as a list of `n + 1` stops. If many journeys use all the tickets, give the alphabetically first one:** compare the journeys stop by stop, and at the first place where they differ, the one with the alphabetically smaller stop name comes first.

The tickets always allow at least one such journey.

Write the function `planTrip(tickets)` (in Python and C: `plan_trip`) that returns the stops in order.
