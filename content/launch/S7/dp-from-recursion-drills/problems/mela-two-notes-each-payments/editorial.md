## Problem

**Count the ways to pay exactly S with at most two tokens of each value.**

```text
Input     Output
4 5       4
1 2 3 4
```

Four selections add up to 5: 1+4, 2+3, 1+2+2 and 1+1+3.

## Understand The Problem

- All values are different.
- Tokens of one kind are identical.
- Only the number used of each kind matters, not the order.

> **Note:** State: kinds considered and amount left. Transition: use 0, 1 or 2 of the next kind. Base case: amount 0 has one way.

## Coming Up With The Solution

### Example 1: two kinds of token

Take values 2 and 3 and S = 7. After value 2, the amounts 0, 2 and 4 have one way. With value 3, amount 7 gets the old ways of 7, 4 and 1: that is 0 + 1 + 0 = 1, namely 2+2+3.

**Why this example?** It shows that only old entries are read, and that the second token matters.

### Brute force

Recurse over the kinds with three choices each. With 100 kinds that is 3 to the power 100 selections.

### Optimal

Keep the number of ways for every amount, using only the kinds seen so far. A new kind of value v turns ways[s] into ways[s] + ways[s−v] + ways[s−2v], all old values. Going through s from S downwards keeps the smaller entries old, so one array is enough. Take the remainder after each addition.

## Writing The Solution

Read the input, call `payWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-two-notes-each-payments-run]]

The time complexity is O(n · S) and the extra space is O(S).

Common mistake: going through s upwards in one array. Then a kind is used again and again.

**The direction of the loop decides how often an item can be used.**
