## Problem

**Count rides and suggest the three best destinations for a prefix.**

```text
Input    Output
6        1
R pune   1
R puri   puri pune
S pu     2
R pune   pune puri
S p      -
S x
```

Both places have one ride and puri is later, so it leads. Pune's second ride then beats puri.

## Understand The Problem

- A ride changes the rank of one place only.
- That rank only goes up.
- At most three names are returned.

> **Note:** A place that was outside a list can enter only through its own ride, so no other place ever needs to be searched for.

## Coming Up With The Solution

### Example 1: a list of three and a fourth place

Ride sa, sb, sc, sd once each: the list for s is sd sc sb. Ride sa: it has 2 rides, so the list is sa sd sc and sb drops out.

**Why this example?** The place that had fallen out returns through its own ride.

### Brute force

Keep all places with counts and last ride, filter by prefix and sort for every question. With 20000 places and 20000 questions this is hundreds of millions of checks.

### Optimal

For every prefix keep a list of at most three names. On a ride, raise the count and visit each prefix of the name: take the name out of the list, insert it before the first name with no more rides, and drop the fourth. A question returns the stored list.

## Writing The Solution

Make one `RideSearch`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:ride-search-three-places-run]]

The time complexity is O(L) for each operation and the extra space is O(total name length).

Common mistake: putting the ridden place behind others with equal rides, or not moving it when the list already has it.

**When scores only rise, a small top list per prefix can be maintained without ever rescanning.**
