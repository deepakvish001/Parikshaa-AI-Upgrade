A fishing boat looks at the next `n` days. If it is at sea on day `i`, it earns `catch[i]` rupees that day. This number can be negative, because on a bad day ice and food cost more than the fish.

The boat starts in the harbour. A **trip** is a run of days in a row at sea. Every time the boat leaves the harbour for a new trip, it pays `diesel` rupees once. Staying at sea costs no more diesel. There is no limit on the number or length of trips, and the boat may never go out.

**Find the largest total earning.**

Write the function `bestEarning(n, diesel, catch)` (in Python and C: `best_earning`) that returns it.
