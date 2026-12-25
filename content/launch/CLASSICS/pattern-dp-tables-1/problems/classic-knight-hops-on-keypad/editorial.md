## Problem

**Count the codes of `n` digits where each next digit is one L-shaped jump from the digit before it.**

```text
Input   Output
2       20
```

With `n = 2` a code is a start digit and one jump. Keys 4 and 6 have 3 jumps, key 5 has 0, and the 7 other keys have 2. The total is 20.

## Understand The Problem

- The order of digits matters: `16` and `61` are two codes.
- A digit may appear again, so `161` is a code of 3 digits.
- Key 5 has no jump, so it counts only when `n = 1`.

> **Note:** The answer is needed modulo `1000000007`, so reduce after every round of additions.

## Coming Up With The Solution

### Example 1: codes of three digits

Start with one code at every digit. After one jump, keys 4 and 6 hold 3 codes, key 5 holds 0, and the others hold 2. Now take `n = 3`. Digit 1 is reached from 6 and 8, so it holds 3 + 2 = 5. Doing this for all digits gives a total of 46.

**Why this example?** It shows that the counts are not equal, so simply doubling the total gives 40, which is wrong.

### Brute force

Write out every code. The number of codes grows more than twice with each digit, so beyond about 30 digits this never finishes.

### Optimal

When you add a digit, only the last digit of the old code matters. So codes with the same last digit can be counted together. Keep 10 counts. For each new length, the count of digit `d` is the sum of the old counts of the digits that jump to `d`. Use a fresh array, so old and new values do not mix. After `n - 1` rounds, add the 10 counts. If an interviewer raises `n` to `10^18`, write the jumps as a 10 by 10 matrix and use fast matrix power.

## Writing The Solution

Read the input, call `countCodes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-knight-hops-on-keypad-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: updating the same array in place, so a new count is used again in the same round.

**If only the last choice affects the next one, store one count for each last choice.**
