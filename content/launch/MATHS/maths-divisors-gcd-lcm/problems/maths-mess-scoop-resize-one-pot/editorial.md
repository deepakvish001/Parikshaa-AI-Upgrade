## Problem

**Find the biggest scoop that fits all pots after replacing at most one pot, and the cheapest way to get it.**

```text
Input        Output
4            6 1
12 18 30 7
```

The pots 12, 18 and 30 have GCD 6, while 7 does not divide by 6. Making the 7 litre pot 6 litres costs 1.

## Understand The Problem

- The scoop size `g` must divide every pot.
- Only one pot may change, to a size from 1 to 10^9.
- First make `g` as big as possible, then make the cost as small as possible.

> **Note:** Changing nothing is also allowed; it appears as a change of cost 0.

## Coming Up With The Solution

### Example 1: one pot that spoils the rest

Take pots 10, 10 and 19. Replacing 19 leaves 10 and 10, so `g = 10`. The nearest multiples of 10 around 19 are 10 and 20. Going up costs 1, so the answer is 10 with cost 1. Replacing a 10 instead gives only `g = 1`.

**Why this example?** It shows that the new pot can be bigger than the old one, not only smaller.

### Brute force

For each pot, find the GCD of all the other pots again. With 100000 pots that is about 10 billion GCD steps, too slow.

### Optimal

Suppose pot i is the one replaced. The other pots stay, so `g` divides all of them and is at most their GCD, call it G. It can reach G, because the new pot may be any multiple of G. So the best for this i is G. To get the GCD of all others fast, keep the GCD of the pots before i and of the pots after i, and combine them. For the cost, the multiple of G closest to `a[i]` is either just below or just above it. Use the lower one only if it is at least 1, and the upper one only if it is at most 10^9. Keep the pair with the biggest G, then the smallest cost.

## Writing The Solution

Read the input, call `bestScoop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-mess-scoop-resize-one-po-run]]

The time complexity is O(n log V) and the extra space is O(n).

Common mistake: taking the cost as `a[i] % g`. That only goes down, and can even make a pot of 0 litres.

**For "all except one", join a prefix answer and a suffix answer.**
