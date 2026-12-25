## Problem

**Count the sets of notes that add up to exactly `x`, where order does not matter.**

```text
Input      Output
4 10       5
2 5 3 10
```

There are five: five notes of 2; two of 2 and two of 3; 2 with 3 and 5; two of 5; and one note of 10.

## Understand The Problem

- Every value can be used any number of times.
- 2+3 and 3+2 are one donation, not two.
- The answer can be very large, so it is taken modulo `1000000007`.

> **Note:** If no choice of notes reaches `x`, the count is simply 0, so no special case is needed.

## Coming Up With The Solution

### Example 1: notes of 1 and 3, amount 4

Start with `ways[0] = 1`. After the note 1, every amount from 0 to 4 has one way. Now add 3: `ways[3]` becomes 1 + `ways[0]` = 2, and `ways[4]` becomes 1 + `ways[1]` = 2. The two ways for 4 are 1+1+1+1 and 1+3.

**Why this example?** Counting orders would give 3 here, since 1+3 and 3+1 would both be counted.

### Brute force

For each value in turn, try every number of its notes. The number of combinations to try grows exponentially with `n`.

### Optimal

Let `ways[s]` count the donations of `s` rupees using only the values handled so far. A new value `v` adds, for each `s`, all donations of `s - v` with one more note of `v`. So run `s` upwards from `v` and do `ways[s] += ways[s - v]`. Because one value is finished before the next starts, each set of notes is built in one fixed order only.

## Writing The Solution

Read the input, call `countWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ways-to-hand-over-donation-run]]

The time complexity is O(n · x) and the extra space is O(x).

Common mistake: putting the amounts in the outer loop. That counts every order of the same notes separately.

**Items outside means sets are counted; amounts outside means sequences are counted.**
