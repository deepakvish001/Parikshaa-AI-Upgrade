## Problem

**Build the shortest code that fits both rules, first in dictionary order.**

```text
Input   Output
m*go?   6
?an*    mangoa
```

In `mangoa` the first rule reads `m`, a star over `an`, then `go` and one letter. The second reads one letter, `an` and a star. Six letters are the least.

## Understand The Problem

- Both rules must use the whole code.
- Length comes first, dictionary order second.
- A star may take nothing.

> **Note:** A test on one rule at a time cannot find the code; both must move together.

## Coming Up With The Solution

### Example 1: two stars that must share

Take `*c` and `b*`. The code must start with `b` and end with `c`. One letter cannot be both, so the shortest is `bc`, with length 2. The empty code and one-letter codes all fail.

**Why this example?** It shows that a letter can be shared only when both rules allow it.

### Brute force

List every word from length 0 up, in order, and test both rules. With 26 letters this is hopeless after a few places.

### Optimal

Let `f(i, j)` be the fewest letters still needed when `i` marks of `p` and `j` of `q` are done. A star can be left for free, or take the letter that the other rule writes. Two ordinary marks must agree. Fill `f` from the end. Then walk forward: keep every pair on a shortest route, and at each place pick the smallest letter among them.

## Writing The Solution

Read the input, call `commonWord`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-stall-rules-common-word-run]]

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: following only one best pair, which can miss a smaller letter later.

**First find distances backwards, then choose letters forwards over all tied states.**
