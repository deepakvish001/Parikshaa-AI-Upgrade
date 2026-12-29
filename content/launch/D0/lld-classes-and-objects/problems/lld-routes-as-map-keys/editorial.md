## Problem

**Make a route that is known by its stops and not by the object that holds them.**

```text
Input                       Output
7                           yes
make r1 3 pul bazaar mela   40
make r2 3 pul bazaar mela   1
same r1 r2
fare r1 40
ask r2
fare r2 45
fares
```

Both routes have the same three stops, so `same` says yes and the fare 40 is found. Storing 45 under `r2` replaces it, and one entry remains.

## Understand The Problem

- A map asks for the hash first and compares only then, so both must agree.
- A key that changes inside a map is lost: it sits where its old hash put it.
- `withStop` and `reversed` answer with new routes, like `3 + 1` does not change the 3.

> **Note:** Such an object is a value object: equal by content, never changed.

## Coming Up With The Solution

### Example 1: two friends write the way to school on two slips

Slip 1 says gate, tree, school, and so does slip 2: one value. Adding a stop to slip 2 gives a third slip with four stops, and slips 1 and 2 are still equal.

**Why this example?** Nothing was rubbed out, so nothing that relied on slip 2 can go wrong.

### Brute force

Search all fares and compare stop by stop. It is right, but every look-up reads the whole list, and the rule for equal routes is written again wherever it is needed.

### Optimal

The constructor copies the stops, and no method changes them. Equality compares the two lists, the hash comes from the same list. `stops()` gives a copy, and the other two methods build a new `Route`. So a key can never move, and any map can use it.

```text
   fares: map ---- key ----> Route   «value object»
   Route -> amount           - stops      own copy, never changed
                             + stops()          -> a new list
                             + withStop(stop)   -> a new Route
                             + reversed()       -> a new Route
                             + equality         from the stops
                             + hash (or key)    from the stops
```

## Writing The Solution

Make one `Route`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) for a call on s stops and the extra space is O(s) for a route.

Common mistake: Keeping the list from the caller. All routes then share one list, and each new route rewrites the old ones, also those that are keys already.

**A value is known by its content, so its content must never change.**
