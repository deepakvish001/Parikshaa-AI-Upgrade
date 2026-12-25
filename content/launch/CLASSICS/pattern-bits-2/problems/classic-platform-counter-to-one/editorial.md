## Problem

**For each number, find the fewest presses that bring it to 1.**

```text
Input   Output
1       7
41
```

41 is odd and ends in 01, so it goes down to 40. Then it halves to 5, goes down to 4, and halves twice.

## Understand The Problem

- An even number has only one move, halving.
- An odd number has two moves, and the choice matters later.
- The number 1 needs no press.

> **Note:** Try 15 by hand. Going down takes six presses, going up takes five.

## Coming Up With The Solution

### Example 1: a number that must go up

Take 11, binary 1011. It ends in 11, so press up to 12. Halve to 6 and to 3. At 3 press down to 2, then halve to 1. That is five presses.

**Why this example?** It shows both rules: the upward move for the ending 11, and the exception at 3.

### Brute force

Try every reachable number level by level until 1 appears. The numbers reachable grow with n, so near 10^18 this is hopeless, and plain recursion on both neighbours repeats the same work again and again.

### Optimal

For an odd number, one neighbour can be halved twice and the other only once. Choose the one that halves twice, because it clears more bits. That means down when the number ends in 01 and up when it ends in 11. Only 3 is different, since 2 then 1 is shorter.

## Writing The Solution

Read the input, call `fewestSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-platform-counter-to-on-run]]

The time complexity is O(t · log n) and the extra space is O(1).

Common mistake: forgetting the case of 3, or storing a number near 10^18 in a 32-bit or floating type.

**Look at the last two bits and keep an eye on 3.**
