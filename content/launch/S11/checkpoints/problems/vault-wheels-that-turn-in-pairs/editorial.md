## Problem

**Find the fewest presses that bring all wheels to 0, or report that none do.**

```text
Input   Output
3 10    5
7 8 5
```

Wheels need 3, 2 and 5 steps. Buttons pressed 0, 2 and 3 times give exactly that, 5 presses.

## Understand The Problem

- Only how often each button is pressed matters.
- A button pressed m times does nothing, so each count is from 0 to m - 1.
- Each wheel is moved by the two buttons beside it.

> **Note:** m is a billion, so trying all first counts is impossible.

## Coming Up With The Solution

### Example 1: a ring of four wheels

Take m = 10 and needs 4, 6, 9, 7. With x1 = t the others are 6 - t, 3 + t and 4 - t, all mod 10. Wheel 1 gives (4 - t) + t = 4, which matches. The total is 0 + 6 + 3 + 4 = 13 for t = 0 and 4 + 2 + 7 + 0 = 13 for t = 4, but 7 + 9 + 0 + 7 = 23 for t = 7.

**Why this example?** It shows that the total stays flat and only jumps where a count wraps.

### Brute force

Search all readings of the wheels. There are m to the power n of them.

### Optimal

Let button 1 be pressed t times. Each next button follows from one wheel, as base plus or minus t. The first wheel closes the ring. For odd n it says 2t ≡ k, with one solution when m is odd and none or two when m is even. For even n the t cancels: either it fails or every t works. Then plus and minus terms balance, so the total changes only by m at wrap points. It drops where a plus term wraps. Sort both halves and sweep those points.

## Writing The Solution

Read the input, call `fewestPresses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:vault-wheels-that-turn-in-pair-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: dividing by 2 as if m did not matter.

**One unknown drives the whole ring; the parity of n decides whether it is free.**
