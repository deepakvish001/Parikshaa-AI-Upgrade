## Problem

**After each range shift of parties, find the smallest turn of the round hall that only renames every party by the same t.**

```text
Input         Output
6 3 3         6 0
0 1 1 2 2 0   2 1
2 3 1         2 1
2 3 2
1 6 1
```

In `0 1 1 2 2 0`, turning by 2 adds 1 to every seat, so the first state has d = 2 and t = 1.

## Understand The Problem

- The renaming is one shift `t` for all seats, mod `c`.
- A change can wrap around the circle, and it can cover all seats.
- The turn by `n` is always good, so there is always an answer.

> **Note:** t is not given. Asking for a constant shift is the same as asking the differences to repeat exactly.

## Coming Up With The Solution

### Example 1: eight seats, period two

Take `0 1 2 3 0 1 2 3` with c = 4. The differences are all 1, around the circle too, so d = 1 and t = 1. Add 2 to seat 1. Two differences change, and now only d = 8 works.

**Why this example?** Length 8 has one prime, 2, so the search must divide by it again and again.

### Brute force

For every d compare each seat with the seat d ahead. That is about n² work per change, hopeless for 100000 seats.

### Optimal

Let `diff[i]` be the next seat minus seat i, mod c. A turn by d is good exactly when `diff` repeats after d. Good turns form a group, so the smallest one divides n. For each prime p, divide n by p while the shorter length still works. Only the lengths n / p^e are ever asked, at most about 17. For each keep the number of places that do not match. A change alters two differences, and each affects two pairs per length. t is the sum of the first d differences; d can be n/(pq), so keep a Fenwick tree for these sums.

## Writing The Solution

Read the input, call `hallTurns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:turning-hall-with-renamed-part-run]]

The time complexity is O(n·k + q·(k + log n)), k ≤ 17 is the number of prime powers in n and the extra space is O(n).

Common mistake: checking only the pair that starts at the changed place. The pair that ends there changes too.

**A range addition is only two changes once you look at differences.**
