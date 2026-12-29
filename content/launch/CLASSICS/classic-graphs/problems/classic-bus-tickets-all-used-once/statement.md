**Find the journey as a list of `n + 1` stops that uses every one of `n` one-way tickets exactly once, starting at the stop named `depot`. If many journeys work, give the alphabetically first one.**

Compare journeys stop by stop: at the first place where they differ, the one with the alphabetically smaller stop name comes first. A stop may be visited many times. Two tickets can be exactly the same, and each of them must be used. The tickets always allow at least one such journey.

Write the function `planTrip(tickets)` (in Python and C: `plan_trip`) that returns the stops in order.
