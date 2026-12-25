## Problem

**Find the fewest kilometres to add so that the stretch holds at least `m` posts.**

```text
Input        Output
4            15
10 25 10 4   0
12 48 10 3   0
10 25 10 2   20
30 30 10 3
```

The stretch from 10 to 25 holds posts 10 and 20. Two more are needed. Post 30 costs 5 km on the right and post 0 costs 10 km on the left.

## Understand The Problem

- A post stands at every multiple of `k`, on the negative side too.
- Both ends of the stretch count, so a post exactly at `l` or `r` is already inside.
- The answer can reach about `10^18`, so use 64-bit numbers.

> **Note:** The posts inside are the multiples from `ceil(l/k)` to `floor(r/k)`. Their count is the difference plus one, and it is zero when no post is inside.

## Coming Up With The Solution

### Example 1: a negative stretch

Take `l = -13`, `r = -11`, `k = 5`, `m = 2`. No multiple of 5 lies inside. The next post on the left is -15, which costs 2. The next post on the right is -10, which costs 1. Two posts are missing, so we take both: the answer is 3.

**Why this example?** It has negative positions and no post inside, the two places where careless division goes wrong.

### Brute force

Add posts one by one, each time the cheaper side. `m` can be a billion and there are 10000 cases, so this is far too slow.

### Optimal

Let `left` and `right` be the distances from the ends to the first post outside, each between 1 and `k`. After that first post, every further post on the same side costs `k`. If one post is missing, take the smaller of the two. If `need` is 2 or more, taking both first posts costs `left + right`, which is never more than one side plus `k`. The rest cost `k` each.

## Writing The Solution

Read the input, call `minExtension`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:phone-posts-in-ambulance-patro-run]]

The time complexity is O(t) and the extra space is O(1).

Common mistake: using `/` as floor for negative numbers, or keeping the answer in a 32-bit type.

**Count multiples with floor and ceil, then pay for the two cheap first steps before the expensive equal ones.**
