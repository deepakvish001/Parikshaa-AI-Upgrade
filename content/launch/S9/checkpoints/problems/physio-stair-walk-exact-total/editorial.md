## Problem

**Build an up and down walk of `n` minutes that ends on the ground and has effort exactly `s`.**

```text
Input   Output
2       UUDDUD
6 5     NO
4 6
```

For 6 minutes and effort 5 the walk UUDDUD works. For 4 minutes even UUDD reaches only 4.

## Understand The Problem

- `n` must be even, since each up needs a down.
- The effort is the area under the walk.
- Any correct walk is accepted.

> **Note:** With `n = 2m` minutes the values go up to `m · m`, which does not fit in 32 bits.

## Coming Up With The Solution

### Example 1: six minutes

`m = 3`. The flattest walk UDUDUD has effort 3 and the tallest, UUUDDD, has 9. Changing a DU into UD lifts one minute by 2, so only 3, 5, 7 and 9 can happen. For 7 we need 2 lifts: the second U moves 1 place and the third U moves 1 place, giving UUDUDD.

**Why this example?** All the possible efforts of one length can be listed.

### Brute force

Search over minute, step and effort. It is correct for a dozen minutes only.

### Optimal

Let `m = n / 2`. The smallest effort is `m` and the largest is `m · m`, and every change of DU into UD adds exactly 2. So we need `m ≤ s ≤ m · m` and `s - m` even. Start with the k-th U in minute `2k + 1`. Moving it `d` minutes earlier adds `2d`. The k-th U, counted from 0, may move at most `k` places, and the order of the U moves stays legal if each takes `min(k, extra)` in turn. All the possible lifts together are exactly the largest effort, so the greedy always finishes.

## Writing The Solution

Read the input, call `stairWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:physio-stair-walk-exact-total-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the parity check, or multiplying `m · m` in a 32-bit type.

**In a construction, first find the smallest, the largest and what each small change adds.**
