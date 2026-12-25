## Problem

**Find the largest XOR of a block of crackers whose total burning time is at most T.**

```text
Input     Output
4 5       7
4 1 6 3
2 3 1 4
```

Crackers 2 and 3 fit in 5 seconds and give 1 XOR 6 = 7. Taking cracker 1 as well would need 6 seconds.

## Understand The Problem

- A show is a block of neighbours with at least one cracker.
- Its time is a sum and its colour is a XOR.
- If no single cracker fits, the answer is -1.

> **Note:** A longer block is not always brighter, because XOR can also become smaller.

## Coming Up With The Solution

### Example 1: a window of two crackers

Take codes 3, 5, 6, each burning 1 second, with T = 2. Prefix XORs are 0, 3, 6, 0. For end 1 the partner is 0, giving 3. For end 2 the partners are 0 and 3, giving 6 and 5. For end 3 the value 0 is out, so the partners are 3 and 6, giving 3 and 6. The answer is 6.

**Why this example?** In the last step an old prefix value must leave; a tree that never forgets would use a show of 3 seconds.

### Brute force

Try every start and extend while the time fits. With a large T this is about 5 billion blocks for 100000 crackers.

### Optimal

The XOR of crackers l+1 to r is `pre[r] XOR pre[l]`. For a fixed r, the allowed l are all indexes from some `left` to r-1, and `left` never moves back. Put prefix values in a binary tree that counts how many values pass each node. Remove the values left of `left`, then walk from the highest bit taking the opposite bit whenever its count is positive.

## Writing The Solution

Read the input, call `bestShow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cracker-string-burn-time-budge-run]]

The time complexity is O(20 · n) and the extra space is O(20 · n).

Common mistake: removing a value but still walking into its empty branch.

**When the partners form a moving window, the XOR tree needs counts so it can forget.**
