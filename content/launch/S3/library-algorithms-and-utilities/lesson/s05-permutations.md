`next_permutation(b, e)` turns the range into the **next larger order** in dictionary order and returns `true`. From the largest order, such as 3 2 1, it goes back to the smallest, 1 2 3, and returns `false`. `prev_permutation` goes the other way.

To visit every order, **sort first**, then loop with `do ... while`, so the sorted order itself is not skipped. Without the sort, a start of 2 1 3 visits only 4 of the 6 orders.

The next order comes from 4 steps:

1. Scan from the right for the **pivot**: the last i with a[i] < a[i + 1]. The suffix after it is falling.
2. No pivot means the whole range is falling: reverse it and return `false`.
3. Scan from the right for the first a[j] > a[i] and swap them.
4. Reverse the suffix after i, so it rises and is as small as it can be.

1 call is O(n) at worst, so all orders cost O(n · n!):

| n | n! |
|---|---|
| 8 | 40320 |
| 10 | 3628800 |
| 12 | 479001600 |

n ≤ 8 is safe, n = 10 is fine at about n steps per order, n = 12 is almost always too slow. Equal values are not repeated: 1 2 2 has 3 orders, not 6.

Java has **no** `next_permutation`. Write the 4 steps in about 10 lines, with the same contract: `false` after the last order, and the array sorted again.

**Worked example 3: every order of 3 1 2.** The program lists all 6 orders, then checks the traps and prints 3 factorials.
