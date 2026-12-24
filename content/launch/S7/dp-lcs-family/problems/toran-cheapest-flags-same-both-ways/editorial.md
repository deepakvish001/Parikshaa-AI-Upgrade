## Problem

**Add flags at the least total price so that the toran reads the same both ways.**

```text
Input                                                 Output
1 5 2 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1   2
abca
```

In abca the two a flags match, and the colour b is dear, price 5. So b stays alone in the middle and only c gets a twin, for 2.

## Understand The Problem

- You only add flags; you never remove or move one.
- A new flag costs the price of its colour.
- A toran that is already mirrored costs 0.

> **Note:** Counting the fewest flags is not enough, because colours differ in price.

## Coming Up With The Solution

### Example 1: two ends of different colours

Let p cost 4 and q cost 1, with toran `ppq`. The ends p and q differ. Giving q a twin costs 1 and leaves `pp`, which is already mirrored. Giving p a twin costs 4 and leaves `pq`, which costs more. So the answer is 1, and the toran is `qppq`.

**Why this example?** It shows both choices at the ends, and how the rest of the toran is solved the same way.

### Brute force

Try both choices at every step with no memory. The same stretch is solved again and again, about 2^1500 times in the worst case.

### Optimal

Let `f(i, j)` be the cheapest price for the flags from `i` to `j`. If the end flags match, it is `f(i+1, j-1)`. Otherwise add a twin of one end: `price[s[i]] + f(i+1, j)` or `price[s[j]] + f(i, j-1)`, and take the cheaper. A stretch of one flag costs 0. Move `i` from right to left; then one array over `j` holds what is needed, with the old value of `f(i+1, j-1)` saved aside.

## Writing The Solution

Read the input, call `cheapestMirror`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:toran-cheapest-flags-same-both-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: always adding the cheaper end colour at once. A cheap step now can force dear flags later.

**Both ends give a choice; solve the shorter stretch for each and compare.**
