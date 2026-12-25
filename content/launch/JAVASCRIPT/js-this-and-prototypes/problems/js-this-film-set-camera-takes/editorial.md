## Problem

**Which two functions let every camera keep its own takes and film?**

```text
Input     Output
2 4       1
wide 10   -1
close 5   wide 1 6
1 1 4     close 0 5
1 2 6
2 1
2 2
```

The wide camera accepts 4 seconds as take 1 and has 6 left. The close camera refuses 6 seconds because it holds only 5, so it reports 0 takes.

## Understand The Problem

- The same `shoot` and `report` sit on all cameras, so their code cannot name one camera.
- A copy made with `{ ...camera }` gets its own numbers but the very same functions.

> **Note:** `this` is decided when the function is called, not where it is written.

## Coming Up With The Solution

### Example 1: a camera and its copy

Take camera `top` with 20 seconds. `top.shoot(8)` runs with `this` as `top`: 8 is at most 20, so `left` becomes 12 and `takes` becomes 1. Copy it as `spare`. Now `spare.shoot(12)` runs with `this` as `spare`: its `left` becomes 0 and its `takes` 2. `top` still has 12 seconds and 1 take.

**Why this example?** one function changed two different objects, each time the one before the dot.

### Brute force

Keep takes and film in a table outside the cameras and look the camera up on every call. But the function gets no camera number, only the seconds. Without `this` it cannot know which row to change, and one shared counter mixes all cameras.

### Optimal

In a call written `object.method()`, JavaScript sets `this` to `object`. So `shoot` checks `this.left`, lowers it, raises `this.takes` and returns it. A refused take returns `-1` before anything is changed. `report` joins the three properties of `this`. Each call takes constant time.

## Writing The Solution

Read the input, call `shoot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: keeping the count in a variable outside the function; all cameras then share one count.

**In a method call, `this` is whoever stands before the dot.**
