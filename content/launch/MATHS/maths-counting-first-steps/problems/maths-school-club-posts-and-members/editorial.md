## Problem

**Count the clubs of `k` students with `d` named posts, modulo `1000000007`.**

```text
Input   Output
5 4 2   60
```

The posts take 5 × 4 = 20 ways. The 2 plain members come from the 3 students left, in 3 ways. So 20 × 3 = 60.

## Understand The Problem

- The posts are all different, so who holds which post matters.
- The plain members are only a group, so their order does not matter.
- `C(a, b)` means the number of ways to choose `b` things from `a` things when order does not matter.

> **Note:** If `k` is larger than `n` the answer is 0.

## Coming Up With The Solution

### Example 1: four students, one post

Take 4 students, a club of 3, with 1 post. The post can go to any of 4 students. The 2 plain members are chosen from the other 3, which gives 3 groups. So there are 12 clubs.

**Why this example?** Here one part cares about order and one part does not, so you see both kinds of counting.

### Brute force

Write down every choice of post holders and every group of plain members. With 2000 students the number of clubs has hundreds of digits, so listing them is hopeless.

### Optimal

Fill the posts one by one: `n`, then `n − 1`, down to `n − d + 1`. Then choose `k − d` students from the `n − d` left. Pascal's rule gives this number: for the last student, either leave them out, `C(i−1, j)`, or take them, `C(i−1, j−1)`. One row of the triangle is enough if you update it from right to left. Each club is built once, so multiply the two counts.

## Writing The Solution

Read the input, call `countClubs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-school-club-posts-and-me-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: treating the posts as a plain group, or ordering the plain members.

**Ask first: if I swap two people, do I get a new result?**
