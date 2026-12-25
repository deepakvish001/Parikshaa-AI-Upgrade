## Problem

**Give every village water at the lowest total of borewells and pipelines.**

```text
Input     Output
4 3       14
5 8 9 3
1 2 2
2 3 4
3 4 7
```

Borewells in villages 1 and 4 cost 8, pipelines 1-2 and 2-3 cost 6, so the total is 14. Pipeline 3-4 at 7 loses to a borewell at 3.

## Understand The Problem

- `b_i` is the price of serving village `i` alone.
- A pipeline is an edge with a price.
- Every group of joined villages needs at least one borewell.

> **Note:** A borewell looks like a property of a village, but it can be drawn as an edge to one common source. Then only edges remain.

## Coming Up With The Solution

### Example 1: a chain with one very cheap borewell

Take borewells 4, 20 and 20 with pipelines 1-2 at 3 and 2-3 at 25. Sorted links are 3, 4, 20, 20 and 25. Take 3 and 4. The next link, village 2 to the source at 20, joins nothing new. Village 3 takes 20. The total is 27.

**Why this example?** It shows one village served by a neighbour and another that prefers its own borewell.

### Brute force

Try every set of pipelines, then add the cheapest borewell of each group. With 30000 pipelines the number of sets is beyond any computer.

### Optimal

Make node 0 and join it to village `i` with price `b_i`. Every village must now reach node 0 at the lowest total price, which is the cheapest spanning tree. Sort all links and keep a link only when a union-find says its ends are in different groups.

## Writing The Solution

Read the input, call `cheapestWater`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:borewell-or-pipeline-every-vil-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: digging exactly one borewell. Two borewells are often cheaper than one long pipeline.

**A price on a node can become an edge to an extra node.**
