## Problem

**Find how many costumes can be lost, in the worst way, while all actors are still dressed.**

```text
Input   Output
2 4 6   2
1 1
1 2
1 3
2 2
2 3
2 4
```

With two costumes lost, actor 1 keeps at least one of his three and actor 2 too, and together they keep two. A third loss leaves one costume for two people.

## Understand The Problem

- A pair says that a costume fits an actor.
- The lost costumes are chosen in the worst possible way.
- Answer -1 means that even zero losses is too many.

> **Note:** The loss can aim at any group of actors, and there are far too many groups and loss sets to try.

## Coming Up With The Solution

### Example 1: three actors sharing four costumes

Actor 1 fits 1, 2, 3, actor 2 fits 2, 3, 4 and actor 3 fits 1, 3, 4. Each actor has 3 choices, so one might say 2. But all three together have only 4 costumes. Losing 2 of them leaves 2 for 3 actors, so the answer is 1.

**Why this example?** The weak group is larger than one or two actors in real tests, and single choices hide it.

### Brute force

Remove every set of t costumes and run a matching. With 400 costumes the number of sets is far too large.

### Optimal

A group S of actors survives the loss of t costumes exactly when it has at least |S| + t fitting costumes, by Hall's theorem. So the answer is the smallest value of fitting costumes minus group size. For the groups containing actor x, this equals the number of extra copies of x that can also be dressed. Match everyone once, then for each x add copies one at a time with an augmenting search, stop at the best value so far, and restore the matching.

## Writing The Solution

Read the input, call `safeLosses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:costumes-lost-at-the-laundry-run]]

The time complexity is O(a · t · k), t ≤ b and the extra space is O(a + b + k).

Common mistake: taking the fewest choices of one actor minus 1. Shared costumes make groups weaker than their members.

**To measure Hall's margin around one vertex, copy it until it no longer fits.**
