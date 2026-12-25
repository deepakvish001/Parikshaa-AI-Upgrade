## Problem

**Add up, over all tickets 0 to N, the largest number that can be made from the ticket's W digits.**

```text
Input   Output
12      492
```

With N = 12 the tickets are 00 to 12 and each prize is the two digits with the larger one first.

## Understand The Problem

- Every ticket has exactly `W` digits, zeros included.
- The prize sorts those digits from large to small.
- The answer is taken modulo `1000000007`.

> **Note:** A sorted number looks like it needs all ten digit counts at once. It does not.

## Coming Up With The Solution

### Example 1: two digits, one level at a time

Take the ticket 253. Its prize is 532. Levels 1 and 2 are reached by 3 digits, so each adds 111. Level 3 is reached by 5 and 3, so it adds 110. Levels 4 and 5 are reached by one digit, so each adds 100. The sum 111 + 111 + 110 + 100 + 100 is 532.

**Why this example?** It shows that the sorted number is just a sum of blocks, one block per level, and each block depends on one count only.

### Brute force

Sort the digits of every ticket. N can have 700 digits, so this is impossible.

### Optimal

A digit d in the sorted number equals the number of levels t from 1 to d that it reaches. For a fixed t the digits reaching t are at the front, so they add `111...1` with c ones, shifted by W − c places. So only c matters. For each t run a digit DP over the digits of N: keep how many prefixes already below N have each value of c, and the c of the tight prefix. There are t choices that keep c and 10 − t choices that raise it. Total work is about 9 · W².

## Writing The Solution

Read the input, call `prizeFund`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-prize-biggest-arrangem-run]]

The time complexity is O(9 · W²) and the extra space is O(W).

Common mistake: keeping the counts of all ten digits as the state. It is far too large and not needed.

**A sorted digit string splits into one simple block for each threshold.**
