## Problem

**List the value of every bracketing of the expression, in order, keeping equal ones.**

```text
Input    Output
10-4*3   -2 18
```

10-4*3 can be bracketed in two ways, giving 18 and -2, printed as -2 18.

## Understand The Problem

- The usual priority of `*` over `+` and `-` does not count here.
- Each bracketing gives one value, even when two values are equal.
- One number alone has one value.

> **Note:** Products of many numbers pass the 32-bit range, so use a 64-bit type or BigInt.

## Coming Up With The Solution

### Example 1: three numbers with two minus signs

Take 9-5-1. If the first minus is applied last, the right part 5-1 is 4 and the value is 5. If the second is applied last, the left part 9-5 is 4 and the value is 3. The list is 3 5.

**Why this example?** The same two signs give two different values, so the order of work matters.

### Brute force

Apply the operators in every possible order and remember each different bracketing. For ten operators that is over three million orders, many of them giving the same bracketing again.

### Optimal

In every bracketing one operator is applied last. Try each operator in that role. Build the values of its left side and its right side, then join every pair. Store the list of each stretch of numbers, working from short stretches to long ones, and sort the final list.

## Writing The Solution

Read the input, call `allValues`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-fare-slip-all-brackets-run]]

The time complexity is O(4^k / k^(1.5)) and the extra space is O(4^k / k^(1.5)).

Common mistake: removing equal values with a set, or letting values overflow an int.

**Choose the last operator, and the two sides become smaller copies of the same question.**
