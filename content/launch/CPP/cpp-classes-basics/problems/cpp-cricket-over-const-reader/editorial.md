## Problem

**Which class records an over and answers questions that change nothing?**

```text
Input   Output
2 4     1 4 1 -
1 1 4   1 0 0 -
2 1     1 4 1 -
1 2 0   1 0 0 -
2 2
```

Over 1 has a four, so it shows one boundary. Over 2 has a single dot ball: no runs, but not six balls, so no maiden.

## Understand The Problem

- `2 i` only reads; asking twice gives the same line.
- A seventh ball changes neither the count nor the total.

> **Note:** a maiden needs a full over, not just zero runs.

## Coming Up With The Solution

### Example 1: an unfinished quiet over

An over gets three dot balls. It shows 3 balls and 0 runs, so `maiden` is false. Three more dot balls make 6 balls and 0 runs, so now it is true. A six after that is ignored.

**Why this example?** the same total gives a different answer depending on the number of balls.

### Brute force

Store every ball in a vector and loop over it for each question. An over has only six balls, so this is cheap, but the counting code is repeated.

### Optimal

Keep the ball count, the total and the boundary count as private members. Only `bowl` changes them, and it stops at six. The other four methods are marked `const`; without that word the function `report`, which has a `const Over&`, would not compile.

## Writing The Solution

Make one `Over`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + n) and the extra space is O(n).

Common mistake: calling `total == 0` a maiden, which is true even for an over with no balls.

**Mark every method that only reads as `const`.**
