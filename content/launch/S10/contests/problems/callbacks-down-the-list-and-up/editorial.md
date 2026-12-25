## Problem

**For every customer on a list called in zig-zag rounds, find the number of the last call that customer gets.**

```text
Input     Output
4         6 2 7 4
2 1 3 1
```

With needs `2 1 3 1`, round 1 closes the two customers who need one call. Going up in round 2, customer 3 is called before customer 1, so customer 1 closes at call 6.

## Understand The Problem

- A customer who needs `v` calls closes in round `v`.
- Odd rounds go down the list and even rounds go up.
- Closed customers take no call numbers.

> **Note:** The answers reach about `5·10^13`, so they need 64 bits.

## Coming Up With The Solution

### Example 1: two customers with the same need

Take needs `2 1 2`. Round 1 is calls 1 to 3 and closes customer 2. Round 2 goes up: customer 3 closes at call 4 and customer 1 at call 5.

**Why this example?** Two customers close in the same round, and that round runs backwards, so the lower one on the list closes first.

### Brute force

Make the calls one by one. With values near a billion and 50000 customers this is 5·10^13 calls.

### Optimal

Split the answer in two. Before round `v`, customer `j` has had `min(a[j], v - 1)` calls; over sorted values this is a running sum of closed values plus `v - 1` for every customer still open. Inside round `v` the open customers are those with `a[j] ≥ v`. If `v` is odd, count the open ones up to position `i`; if even, the open ones from `i` to the end. A Fenwick tree over positions gives this. Answer all customers of one value first, then remove them together.

## Writing The Solution

Read the input, call `closingCall`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:callbacks-down-the-list-and-up-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: flipping the direction once per different value. Rounds with no closing turn the list too, so only the parity of `v` matters.

**Split a finishing time into the full rounds before and the place inside the last one.**
