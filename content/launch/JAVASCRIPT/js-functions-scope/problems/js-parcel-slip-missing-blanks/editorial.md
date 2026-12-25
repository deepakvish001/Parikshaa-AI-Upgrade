## Problem

**Which function fills only the blank boxes of a slip, with values that are fresh at the time of the call?**

```text
Input          Output
5 3            4 5 20 101
book 4 - - -   4 7 28 102
board 7        tokens 2
book 4 - - -
```

The morning rate is 5, so weight 4 costs 20. The board then changes to 7, and the same blank slip costs 28. Each blank token takes the next number.

## Understand The Problem

- `-` reaches your function as `undefined`, and only that is blank.
- A given `0` is a real value: a free rate, a waived fee, token number zero.
- `nextToken()` changes something each time it is called.

> **Note:** the fee must follow the rate on this slip, whether that rate was given or filled.

## Coming Up With The Solution

### Example 1: a free parcel

Take board rate 10 and the slip weight 6, rate 0, fee blank, token blank. The rate is given as 0, so `officeRate()` is not asked. The fee is 6 times 0, which is 0. The token is blank, so one new token is taken and printed.

**Why this example?** a test with `||` would have thrown away the 0 and charged 60.

### Brute force

Write three `if (x === undefined)` lines at the top of the body. It is correct, but the list of parameters no longer shows what is optional.

### Optimal

Put each value in the parameter list as a default. JavaScript evaluates a default only when the argument is `undefined`, and it evaluates it again on every such call, so `officeRate()` sees the latest board and `nextToken()` runs only when needed. Defaults are filled from left to right, so `fee = weight * rate` already sees the final rate.

## Writing The Solution

Read the input, call `makeParcel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call and the extra space is O(1).

Common mistake: using `||` to fill blanks, or storing the board rate in a constant when the program starts.

**A default is an expression that runs per call, not a value saved once.**
