## Problem

**Count the sets of opened crates in which every crate that stays closed has a true tag.**

```text
Input     Output
4         7
0 1 1 2
```

At the start there is 1 way. Crate 1 (tag 0) may be opened or waved, giving 2. Crate 2 (tag 1) is opened in both ways and may also be waved in the 1 way with 1 opened crate, giving 3. The last two crates give 5 and then 7.

## Understand The Problem

- `tags[i]` speaks only about opened crates before crate `i`.
- An opened crate is free, so opening everything is always allowed.
- Ways are different sets, not different orders.

> **Note:** The only fact about the past that matters later is how many crates were opened.

## Coming Up With The Solution

### Example 1: a tag that only one history satisfies

Take tags 0, 0. Before crate 1 nothing is open, so it may be opened or waved. Crate 2 is always free to be opened, but it may be waved only if crate 1 was waved too. So the opened sets are {1, 2}, {2} and the empty set: 3 ways.

**Why this example?** It shows that a tag is true for some histories and false for others, so the histories must be counted apart.

### Brute force

Try all 2^n sets and check each. With n = 100000 this is impossible. A table of counts by crates and by number opened is O(n^2), still too slow.

### Optimal

Let ways[c] count the histories with c opened crates. A new crate opens in every history, which moves ways[c] to ways[c+1]. Histories with c equal to the tag may also wave it, so ways[tag] stays as well. Keep the row in an array of length about 2n and move the start of the row one step back for each crate: that is the shift, at no cost. Then add the old value into one cell. The total grows by exactly that value, so it is kept on the side.

## Writing The Solution

Read the input, call `countWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crates-waved-through-on-true-t-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: replacing the cell instead of adding to it. The cell already holds the histories that reached it by opening.

**When a whole row shifts, move the index, not the data.**
