## Problem

**Put all stones of consecutive weights on two pans with the smallest difference, and show which stone goes where.**

```text
Input   Output
9 1     1
        LRRLRRRLL
```

The total is 45, so the pans cannot be equal. Stones 1, 4, 8 and 9 give 22 against 23.

## Understand The Problem

- The stones are exactly the whole numbers from `s` to `s+n-1`.
- No stone may be left outside the pans.
- Letter `i` belongs to the stone `s+i-1`.

> **Note:** Equal pans are not always possible, even when the total is even.

## Coming Up With The Solution

### Example 1: heavy stones and an odd count

Take n = 3 and s = 10, so the stones are 10, 11 and 12 with total 33. One stone alone weighs at most 12, and the other two weigh 21. So the difference is 9. Moving more stones to one side only makes it worse.

**Why this example?** It shows that with heavy stones the number of stones on each pan decides the answer.

### Brute force

Try both pans for every stone and keep the best. That is 2^n ways, fine for 12 stones and hopeless for 100000.

### Optimal

With heavy stones the two pans need almost the same count, so give the left pan k = n//2 stones. Any k stones from a consecutive run can reach every total from the k lightest to the k heaviest, because one stone can move up by one step at a time. So the best left total is half of everything, or the k heaviest if even that is less than half. To build it, start with the k lightest. Lift the heaviest chosen stones by n-k places each while there is enough left, then lift one stone by the remainder.

## Writing The Solution

Read the input, call `splitStones`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stone-row-two-pans-balance-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Assuming the answer is 0 or 1 from the parity of the total.

**Find the whole range a group can reach before trying to build one value.**
