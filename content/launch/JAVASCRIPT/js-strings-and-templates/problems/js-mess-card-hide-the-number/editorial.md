## Problem

**How do you clean a typed code, hide all but its end and group it in fours?**

```text
Input            Output
2                ****-**98-7
3 MS-42 10 987   ****
0 ab12
```

`MS-42 10 987` cleans to nine characters; six stars and `987` are cut into `****`, `**98` and `7`.

## Understand The Problem

- Separators are removed before anything is counted.
- Groups start from the left, so the shown part can be split across two groups.

> **Note:** both extremes, showing nothing and showing all, must work.

## Coming Up With The Solution

### Example 1: a short code

Take `k = 2` and `AB-1 234`. Removing spaces and dashes gives `AB1234`, six characters. Four are hidden, so the masked text is `****34`. Slices of four give `****` and `34`, joined as `****-34`.

**Why this example?** it has both separators and a short last group.

### Brute force

Loop over the clean code, write a star or the real character by the position, and add a dash whenever the position is a multiple of four. It is correct but mixes two jobs in one loop.

### Optimal

`split(" ").join("")` removes all spaces, and the same with `-` removes the dashes. The hidden count is `length - k`, but never below zero. `repeat` makes the stars and `slice(hidden)` takes the visible end. Last, slices of four are collected and joined with `-`.

## Writing The Solution

Read the input, call `maskCard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(total length).

Common mistake: writing `code.slice(-k)` for the visible end; with `k = 0` it returns the whole code and the secret is on the board.

**Count from the front with `length - k`, and never let a count go below zero.**
