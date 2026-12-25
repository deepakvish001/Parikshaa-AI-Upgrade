## Problem

**Put the ranks 1 to n on a circle so that the sum of neighbour differences is exactly S.**

```text
Input   Output
8 24    1 5 7 8 2 4 3 6
```

With 8 saris and S = 24 one peak gives only 14, so the peaks 4, 6, 8 and the valleys 1, 2, 3 are used. With 5 saris and S = 9 the answer is -1 because a circle sum is always even.

## Understand The Problem

- A jump is the difference of two neighbouring ranks.
- The circle is read from sari 1.
- `S` can be larger than a 32-bit number.

> **Note:** Saris that sit inside a climb or a descent add nothing extra. Only peaks and valleys count.

## Coming Up With The Solution

### Example 1: six saris, sum 14

Take n = 6 and S = 14, so half is 7. Two peaks and the valleys 1 and 2 give 2 · (6 + p − 3), so p = 4. The other saris 3 and 5 go on the climb from 1 to 6. The circle is 1 3 5 6 2 4, with jumps 2, 2, 1, 4, 2, 3, adding to 14.

**Why this example?** One peak gives only 10, so a second turn is needed, and it shows where the other saris go.

### Brute force

Try every order starting with 1. That is (n − 1)! orders.

### Optimal

The sum is twice the peaks minus the valleys. Use valleys 1..t and peaks that include n. For a fixed t, half of the sum can be every integer from n − 1 + (t − 1)² to t(n − t), because the t − 1 other peaks can be raised one step at a time. The next range starts no later than one after this one ends, so all even sums from 2n − 2 to floor(n²/2) are possible. Take the largest t whose range starts at or below the half, raise peaks from the last one, put the unused middle ranks on the climb from 1 to n, then alternate valleys and peaks.

## Writing The Solution

Read the input, call `arrangeStand`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-mannequin-stand-exact-pr-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting that an odd total is impossible, or using the limit of a straight row instead of the circle.

**When a sum must be exact, find a family of shapes whose ranges join without gaps.**
