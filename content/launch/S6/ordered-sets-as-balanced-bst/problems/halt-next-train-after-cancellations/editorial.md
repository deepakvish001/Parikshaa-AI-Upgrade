## Problem

**For each passenger, find the next listed train, going round to tomorrow if today has none left.**

```text
Input        Output
8            900
add 400      900
add 900      400
ask 500      -1
ask 900
cancel 900
ask 500
cancel 400
ask 10
```

With 400 and 900 listed, a passenger at 500 waits for 900. After 900 is cancelled, nobody can leave after 500 today, so the answer is 400. With nothing listed the answer is -1.

## Understand The Problem

- The list changes between questions, so it cannot be sorted once and left.
- A time equal to `t` still counts.
- Adding a listed time or cancelling a missing one changes nothing.

> **Note:** Only the order of the times matters, never the order in which they were added.

## Coming Up With The Solution

### Example 1: a short evening list

Add 300, 100 and 700. The set reads 100, 300, 700. A passenger at 301 gets 700. A passenger at 701 runs past the end, so gets 100. Cancel 100 and ask at 701 again: the answer is now 300.

**Why this example?** It shows the search inside the list, the jump to tomorrow, and how a cancel changes a later answer.

### Brute force

Keep all listed times in a plain collection and, for every ask, look at each one to find the smallest that is not below `t`. With 100000 requests and up to 86400 times this is billions of steps.

### Optimal

An ordered set keeps the times sorted while they join and leave. Ask for the first element `>= t`, called `lower_bound` in C++ and `ceiling` in Java. If there is none, the smallest element is tomorrow's first train. Each request costs O(log n). Python has no ordered set, so a sorted list with binary search does the same job here.

## Writing The Solution

Read the input, call `nextTrains`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:halt-next-train-after-cancella-run]]

The time complexity is O(q log q) with a balanced tree and the extra space is O(q).

Common mistake: forgetting the case where the search returns nothing, and reading past the end of the set.

**Next value at or after `t` is what an ordered set is made for.**
