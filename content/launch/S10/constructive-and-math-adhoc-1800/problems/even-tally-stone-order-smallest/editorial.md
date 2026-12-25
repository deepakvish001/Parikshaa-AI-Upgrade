## Problem

**Order the stones 1 to n so that exactly q running totals are even, taking the lexicographically smallest such order.**

```text
Input   Output
6 1     1 2 3 5 4 6
```

With q = 1 the order starts 1, 2, 3, which gives one even total. Taking 4 next would give a second one, so 5 comes first.

## Understand The Problem

- Every stone is used exactly once.
- A written total is the sum of all stones placed so far.
- The smallest order is decided by the earliest position.

> **Note:** Only the parity of a stone matters for the count, so only the smallest unused odd and even stone can ever be chosen.

## Coming Up With The Solution

### Example 1: a count that the odd stones alone force

Take n = 4 with odd stones 1 and 3. From an even total, the first odd stone makes it odd and the second makes it even again. So exactly one odd stone ends on an even total. The two even stones can each sit where the total is even or odd, adding 0, 1 or 2. So q may be 1, 2 or 3, and 0 or 4 are impossible.

**Why this example?** It shows that the possible counts form a range without holes.

### Brute force

Try all orders in increasing order and stop at the first good one. That is n factorial orders, fine for 8 stones only.

### Optimal

The odd stones cut the order into blocks of alternating parity. Placing o odd stones from parity p makes (o+p)//2 even totals by themselves. Each even stone adds one if its block is even, else nothing. While an odd stone is left, both kinds of block exist, so the evens can add any number from 0 to e. With no odd stone left they add e or 0. So a state is checked at once. At each step try the smaller of the next odd and next even stone, and take the other if the check fails.

## Writing The Solution

Read the input, call `stoneOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:even-tally-stone-order-smalles-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Checking only that enough stones remain for the even totals still wanted.

**If feasibility is a simple range, greedy gives the smallest answer.**
