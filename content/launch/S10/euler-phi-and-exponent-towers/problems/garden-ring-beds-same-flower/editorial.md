## Problem

**After each new multiplier, count the orbits of the beds 0 to p^k - 1.**

```text
Input    Output
5 2 3    13 7 7
24 7 1
```

Rule 24 is -1 modulo 25 and has order 2, so there are 1 + 4/2 + 20/2 = 13 groups. Rule 7 raises L to 4, giving 1 + 4/4 + 20/4 = 7.

## Understand The Problem

- A rule keeps `gcd(x, m)` the same, because `a` is not divisible by `p`.
- Beds with `gcd(x, m) = m / p^j` are `(m / p^j) · u`, where `u` is a unit modulo `p^j`. There are phi(p^j) of them.
- Bed 0 is always a group of its own.

> **Note:** Groups can only merge as rules arrive, and they change only when L grows.

## Coming Up With The Solution

### Example 1: 27 beds and the rules 26 and 4

Take p = 3 and k = 3. Rule 26 has order 2: the classes of 2, 6 and 18 beds give 1, 3 and 9 groups, plus bed 0, so 14. Rule 4 has order 9, so L = 18. Modulo 3, 9 and 27 the sizes are 2, 6 and 18, so each class is one group: 4 in all.

**Why this example?** The same L shrinks by different amounts in the smaller classes.

### Brute force

Union every bed x with bed a·x for every rule. With a billion beds this does not even fit in memory.

### Optimal

Modulo an odd prime power there is a primitive root, so the units form one cycle of length phi(m). The products of the rules are then the only subgroup of size L, the lcm of their orders. Its image modulo p^j has size L / gcd(L, p^(k-j)), because the map down to p^j has a kernel of size p^(k-j). Every group in class j has exactly that size, so add phi(p^j) divided by it, plus 1 for bed 0. Recompute only when a rule does not satisfy a^L = 1; L can grow only about 30 times.

## Writing The Solution

Read the input, call `groupCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garden-ring-beds-same-flower-run]]

The time complexity is O(sqrt(m) + n · log m + log^3 m) and the extra space is O(n).

Common mistake: dividing every class by the same L. The lower classes see fewer multipliers when p divides L.

**In a cyclic group, many multipliers act like one, and only its order matters.**
