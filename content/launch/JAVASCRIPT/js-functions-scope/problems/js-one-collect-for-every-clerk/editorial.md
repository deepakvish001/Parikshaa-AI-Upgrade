## Problem

**Which shared function adds coins to the clerk who calls it and returns a report that stays tied to that clerk?**

```text
Input             Output
2 4               18
asha 10           asha 18
bala 0            7
collect 1 2 5 3   asha 18
show 1
collect 2 1 7
lend 1 2
```

Asha calls `collect`, so `this` is Asha and her total goes from 10 to 18. The report is later called from Bala's object, yet it still prints `asha 18`.

## Understand The Problem

- One function serves every clerk, so it cannot name a clerk in its code.
- The report is called in two ways, and neither way may change whose report it is.
- The total is read late, not copied early.

> **Note:** the two functions need opposite behaviour from `this`.

## Coming Up With The Solution

### Example 1: a report that travels

Take clerk Charu with total 20 who collects 1 and 2. Inside `collect`, `this` is Charu, so the total becomes 23. The arrow returned has no `this` of its own. When Dev's object calls it, it still looks outward and finds Charu, so the line is `charu 23`.

**Why this example?** a normal function in that place would have printed Dev.

### Brute force

Save `const clerk = this;` in `collect` and return a normal function that reads `clerk.name`. It is correct and was the usual habit before arrows, but it needs one extra name.

### Optimal

Declare `collect` with `function`, so the call `clerk.collect(...)` decides `this`. Return an arrow function: it takes `this` from the `collect` call that made it, and no later way of calling it can change that. Build the string inside the arrow, so it reads the newest total.

## Writing The Solution

Read the input, call `collect`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) per collect and the extra space is O(1) per report.

Common mistake: writing `collect` itself as an arrow, so that it never sees the clerk; or returning a normal function that reads `this` and finds nothing.

**Use `function` when the caller should choose `this`, and an arrow when the maker should.**
