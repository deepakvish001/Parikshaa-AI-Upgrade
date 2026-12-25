## Problem

**Simulate the pile of mail bags and print what is left.**

```text
Input     Output
4         2
2 1 1 5   3 5
```

Bags 2 and 1 are placed. The next 1 matches, giving 2, which matches the 2 below and gives 3. Then 5 goes on top, so the pile is 3 5.

## Understand The Problem

- The pile is listed from bottom to top.
- A tied bag has grade one higher than its two parts.
- Tying can happen many times after one arrival.

> **Note:** Only the top of the pile ever changes, so nothing deeper needs to be looked at first.

## Coming Up With The Solution

### Example 1: a chain reaction

Take the bags 4, 3, 3. The pile is 4, then 4 3. The last 3 matches the top, giving 4. Now it matches the bag below, giving 5. The pile is just 5.

**Why this example?** One arrival causes two ties, which shows why one check is not enough.

### Brute force

Keep a list and after every arrival copy it with the top pair tied. Copying a list of 100000 bags again and again costs about n^2 steps.

### Optimal

Treat the pile as a stack. Hold the incoming grade in a variable. While the stack is not empty and its top equals this grade, pop the top and add 1 to the grade. Then push the grade. Each bag is pushed once and popped at most once, so the total work is linear even when one arrival ties many bags.

## Writing The Solution

Read the input, call `tieBags`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:post-office-bag-tying-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `if` instead of `while`, which stops after the first tie and leaves equal grades next to each other.

**When only the newest items can combine, use a stack and keep combining.**
