## Problem

**Answer each merge request with same, full or joined, and count the clubs at the end.**

```text
Input   Output
5 3 4   joined
1 2     joined
3 2     full
4 1     same
3 1     3
```

With a limit of 3, dancers 1 and 2 join and then 3 joins them. Adding 4 would make 4 members, so it is full. The request 3 1 is inside one club.

## Understand The Problem

- The limit applies to the club after merging.
- A refused request leaves no trace.
- The club count starts at n and drops by one on each join.

> **Note:** Whether a request is refused depends on all earlier ones, so answer them in order.

## Coming Up With The Solution

### Example 1: a refusal followed by a success

Let the limit be 4. Clubs of 3 and 2 cannot merge, since 5 is more than 4. The club of 3 can still take a single dancer, making exactly 4. After that it takes nobody.

**Why this example?** A refusal does not freeze a club. It may still grow by a smaller one.

### Brute force

Keep a label per dancer. For each request count both clubs by scanning the list, and relabel on a join. Each request costs order n.

### Optimal

Keep a disjoint set union with sizes. For a request find the two leaders. If equal, answer same. Else if the two sizes add to more than k, answer full. Otherwise hang the smaller under the bigger, add the sizes, reduce the club count and answer joined.

## Writing The Solution

Read the input, call `hallRequests`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dance-clubs-hall-seat-limit-run]]

The time complexity is O(n + m · α(n)) and the extra space is O(n).

Common mistake: testing the size before testing whether the two dancers already share a club.

**Check the leaders first, then the limit, then join.**
