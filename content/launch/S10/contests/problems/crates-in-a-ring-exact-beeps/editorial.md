## Problem

**Build a ring of the numbers 1 to n with exactly k neighbouring pairs of odd sum.**

```text
Input   Output
3       1 2 3 5 7 4 6
7 4     -1
4 3     -1
3 0
```

With n = 7 and k = 4 the ring 1 2 3 5 7 4 6 has four odd pairs. The cases with k = 3 and k = 0 have no ring at all.

## Understand The Problem

- The sum of two numbers is odd only when one is odd and the other even.
- The list is a ring, so the last and first crates are neighbours too.
- Any correct order is accepted.

> **Note:** Walk once around the ring. You move from odd to even as often as you move back, so the number of beeps is even. Both kinds exist, so it is at least 2.

## Coming Up With The Solution

### Example 1: blocks on a small belt

Take n = 8 and k = 4. We need two odd blocks and two even blocks. Use the odd block 1, the even block 2, then the odd block 3 5 7 and the even block 4 6 8. The borders are 1-2, 2-3, 7-4 and 8-1.

**Why this example?** It shows that only the borders between blocks count.

### Brute force

Try every way to place odd and even crates and count. A hundred crates give far too many ways.

### Optimal

Blocks of odd and even numbers alternate around the ring, and each border is one beep. So k = 2m, with m odd blocks and m even blocks. There are only n // 2 even numbers, which gives k ≤ 2·(n // 2). Put 1, 2, ..., k - 2 one by one, which makes m - 1 blocks of each kind. Then put every remaining odd number, then every remaining even number. This is O(n).

## Writing The Solution

Read the input, call `beepRing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crates-in-a-ring-exact-beeps-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the pair formed by the last and the first crate, and allowing an odd k.

**On a ring, the number of switches between two kinds is always even.**
