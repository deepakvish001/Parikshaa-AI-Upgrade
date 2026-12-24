## Problem

**Count the labels that the rule `p` covers completely.**

```text
Input    Output
s?l*     3
5
silk
sal
wool
salwar
sl
```

The rule asks for `s`, any one letter, `l`, and then anything. `silk`, `sal` and `salwar` do that, so the answer is 3.

## Understand The Problem

- `?` always takes one letter.
- `*` may take no letter at all.
- The rule must use up the whole label.

> **Note:** A label that only starts well does not count unless the rule ends with `*`.

## Coming Up With The Solution

### Example 1: a star that has to give letters back

Take rule `*an` and label `banana`. The star can cover `banana` up to any place, but `an` must then sit at the very end. The label ends with `na`, so it does not fit. With `banan` it would.

**Why this example?** A greedy star that takes letters and never looks back gets such cases wrong.

### Brute force

For each star try covering nothing, one letter, two letters and so on. With six stars and a label of 200 letters this is billions of tries.

### Optimal

Keep a row where `row[j]` says the marks read so far cover the first `j` letters. A letter or `?` moves every true place one step forward. A `*` makes every place after the first true place true. Each label costs the length of the rule times its own length.

## Writing The Solution

Read the input, call `countFits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-label-rule-matches-run]]

The time complexity is O(|p| · total letters) and the extra space is O(longest label).

Common mistake: forgetting that a star may be empty, or accepting a matched beginning.

**A star in a table is just a running OR along the row.**
