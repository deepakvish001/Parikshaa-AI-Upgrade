## Problem

**Count the ways to put every umbrella on one of its two shelves, one umbrella per shelf.**

```text
Input   Output
6 4     6
1 2
2 3
4 5
5 4
```

Shelves 1, 2, 3 form one group with two umbrellas, so one shelf of the three stays empty. Shelves 4 and 5 share two umbrellas that can swap. Shelf 6 stays empty. So 3 · 2 · 1 = 6.

## Understand The Problem

- Each umbrella chooses exactly one of its shelves.
- A shelf takes at most one umbrella.
- If even one group cannot be filled, the answer is 0.

> **Note:** Groups that share no shelf are independent, so their counts multiply.

## Coming Up With The Solution

### Example 1: a chain and a self tag

Take tags (1,2), (2,3), (3,3). The third umbrella must sit on shelf 3, so the second goes to 2 and the first to 1. There is one way.

**Why this example?** A tag with the same shelf twice leaves no choice at all, while a longer cycle leaves two.

### Brute force

Try both shelves for every umbrella. With 50000 umbrellas that is 2 to the power 50000 choices.

### Optimal

See shelves as vertices and umbrellas as edges; each edge picks one of its ends, and no end is picked twice. Join groups with DSU and keep, for each, its shelves, its umbrellas and whether it has a self tag. If umbrellas exceed shelves, the answer is 0. A connected group with one umbrella fewer is a tree: choose the empty shelf and every umbrella is forced, so there are as many ways as shelves. With equal counts there is exactly one cycle: it can turn two ways, or one if it is a self tag, and the rest is forced.

## Writing The Solution

Read the input, call `countPlacings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lost-umbrellas-two-shelf-tags-run]]

The time complexity is O((n + m) · α(m)) and the extra space is O(m).

Common mistake: giving 2 ways to a cycle that is a single self tag.

**When each item has two places, draw a graph and count edges against vertices in each component.**
