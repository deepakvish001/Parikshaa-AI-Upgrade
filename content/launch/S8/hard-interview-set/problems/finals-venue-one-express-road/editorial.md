## Problem

**Choose the venue and one express road so that the total travel time is smallest.**

```text
Input       Output
5           20
3 1 1 2 1
1 2 5
2 3 2
2 4 4
4 5 6
```

There are 8 teams. The road costs are min-side times minutes: 3·5, 1·2, 3·4 and 1·6, a total of 35. Removing 15 leaves 20.

## Understand The Problem

- Every team travels along the only route to the venue.
- The express road takes 0 minutes but the route stays the same.
- The total is large, so use 64 bits.

> **Note:** Do not search for the venue first. Think about what one road must cost.

## Coming Up With The Solution

### Example 1: a line of four towns

Towns in a line have teams 2, 1, 1, 6 and roads of 3, 5 and 1 minutes. There are 10 teams. The first road splits them 2 and 8, cost 6. The second 3 and 7, cost 15. The third 4 and 6, cost 4. Total 25, largest 15, answer 10.

**Why this example?** The road with the most minutes is also the busiest here, but the rule compares the product.

### Brute force

For each express road and each venue add up all distances. That is about n^3 work.

### Optimal

A road splits the towns in two sides with s and S - s teams. Wherever the venue is, one of these groups must cross, so the road costs at least t · min(s, S - s). A town where every road is crossed by its smaller side exists (the weighted middle), and it does not depend on the minutes. So the total is the sum of these costs. An express road sets one term to 0, so remove the largest. One walk of the tree gives every s.

## Writing The Solution

Read the input, call `leastTravel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:finals-venue-one-express-road-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: making the slowest road express without looking at how many teams use it.

**In a tree, count the total road by road.**
