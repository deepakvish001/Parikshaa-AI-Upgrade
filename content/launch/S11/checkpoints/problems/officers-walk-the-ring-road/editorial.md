## Problem

**Find the smallest D so that every wanted place gets its own officer from at most D kilometres away.**

```text
Input             Output
8                 2
0 0 3 0 0 0 0 0
1 0 0 0 2 0 0 0
```

From post 3, posts 1 and 5 are both 2 kilometres away, and no wanted place is closer, so the answer is 2.

## Understand The Problem

- `have[i]` and `need[i]` are counts, and they can be a billion.
- Officers of one post may go to different posts, even both ways.
- Only the longest walk matters, not the total.

> **Note:** The counts make it impossible to handle officers one by one.

## Coming Up With The Solution

### Example 1: two groups on six posts

Four officers stand at post 1, and posts 2 and 6 want two each. With D = 1 two walk forward and two walk back over the road from 1 to 6, so the answer is 1.

**Why this example?** A method that only walks from post 1 upward would say 5.

### Brute force

Match single officers to single places. There can be 10^14 of them.

### Optimal

Unroll the ring and number officers and places in order. In a best plan nobody overtakes, so officer k takes place k + s. Test a fixed D. For officers number A+1 to A+h at post i, the places within reach are those numbered above P(i-D-1) and at most P(i+D), where P counts places up to a position. So s is at least P(i-D-1) - A and at most P(i+D) - A - h. D works when all these intervals meet. Binary search D from 0 to n/2.

## Writing The Solution

Read the input, call `lastArrival`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:officers-walk-the-ring-road-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: choosing the shift that makes the total walking smallest. It can leave one officer with a longer walk than needed.

**On a ring, keep the order and search for the one unknown shift.**
