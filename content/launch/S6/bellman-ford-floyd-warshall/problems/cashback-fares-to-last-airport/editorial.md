## Problem

**Find the smallest total net fare from airport 1 to airport n, where some fares are negative.**

```text
Input    Output
4 4      6
2 4 4
1 2 5
1 3 8
3 2 -6
```

The route 1, 3, 2, 4 costs 8, then -6, then 4, which is 6 in total. It beats the direct-looking route 1, 2, 4 that costs 9.

## Understand The Problem

- A flight is one-way, and its net fare may be negative.
- No round trip pays you, so a cheapest trip never needs to visit an airport twice.
- A negative total is a normal answer.

> **Note:** The usual "nearest first" method fixes an airport as soon as it is picked. A negative flight found later can still make it cheaper, so that method can print a wrong fare.

## Coming Up With The Solution

### Example 1: a cashback that arrives late

Take 3 airports with flights 1 to 2 costing 3, 1 to 3 costing 6, and 3 to 2 costing -5. Airport 2 first looks like it costs 3. Then we reach 3 with 6, and the flight from 3 offers airport 2 the fare 1.

**Why this example?** The fare of airport 2 improves after a cheaper airport was already settled, which is exactly the trap.

### Brute force

Walk every route that does not repeat an airport and keep the cheapest one ending at n. It is easy to trust, but the number of routes grows like a factorial, far too much for 500 airports.

### Optimal

Keep best[1] = 0 and everything else unknown. In one pass, look at each flight u to v and lower best[v] to best[u] + w if that is smaller. After pass number k, every airport is at least as good as its cheapest trip of k flights. A cheapest trip has at most n - 1 flights, so n - 1 passes finish the job. Stop early if a pass changes nothing.

## Writing The Solution

Read the input, call `cheapestFare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cashback-fares-to-last-airport-run]]

The time complexity is O(n · m) and the extra space is O(n + m).

Common mistake: using an unknown fare as a starting point. Only relax from airports you have already reached, or a huge "infinity" minus a cashback looks like a real fare.

**With negative edges, relax everything again and again instead of fixing airports one by one.**
