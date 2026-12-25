## Problem

**Choose the cheapest ledges so that every run of K chambers on a climb has one.**

```text
Input         Output
6 3           6
4 7 3 5 3 5
1 2 3 2 5
```

Ledges in chambers 3 and 5 touch all four runs for 6 rupees. Chamber 2 alone does it too, but for 7.

## Understand The Problem

- Only runs that go straight up count, never two branches.
- A chamber may serve runs of many branches at once.

> **Note:** f(v, d) is the least cost below v if the open climb that ends at v has at most d chambers. More freedom never costs more, so f falls as d grows.

## Coming Up With The Solution

### Example 1: a cap

Let f without a ledge at v be 12, 9, 4 for d = 1, 2, 3. A ledge at v gives 10. Then f becomes 10, 9, 4. The differences 3 and 5 become 1 and 5: only the first one shrinks.

**Why this example?** A cap changes just the front of the list of differences.

### Brute force

There are 2^60000 sets. A DP with K values at each chamber needs up to 1.8 billion steps when K is 30000.

### Optimal

Without a ledge, f(v, d) is the sum of f(child, d - 1): the differences shift one place and add up. The long path keeps its array in place, so the shift is free, and a short child costs only its height. With a ledge, the cost is `c_v` more than the sum of f(child, K - 1), so the differences at v can sum to at most `c_v`. Cut the excess from the front, or add what is missing at place 0. A difference that reaches place K - 1 is paid for sure: add it to the answer.

## Writing The Solution

Read the input, call `leastLedges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rest-ledges-in-the-deep-cave-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: looking for the next difference place by place. Link the places that are not empty.

**When a DP array shifts, adds and is capped, keep its differences.**
