## Problem

**Which names, in capitals, belong to the students who came in more than `limit` minutes after 9 pm?**

```text
Input      Output
4 10       RAVI MEENA
ravi 25
asha 10
zoya -5
meena 11
```

With a limit of 10, only 25 and 11 are above it, so `RAVI MEENA` is printed in register order.

## Understand The Problem

- Minutes may be negative, which means the student came early.
- The answer keeps register order and repeats.

> **Note:** being exactly at the limit is allowed.

## Coming Up With The Solution

### Example 1: a short register

Take limit 5 and the entries `om 9`, `zoya 5`, `om 6`. The first passes the test and becomes `OM`. The second is not above 5, so it is dropped. The third passes and becomes `OM` again. The answer is `OM OM`.

**Why this example?** it shows both the strict test and a repeated name.

### Brute force

A `for` loop with an `if` inside, adding `name().toUpperCase()` to an `ArrayList`. It is correct and takes one pass over at most 2000 entries, but the two jobs, choosing and changing, are mixed in one body.

### Optimal

`register.stream()` gives the entries one by one. `filter` takes a test and lets only the passing entries go on. `map` takes a function and replaces each entry by its result, so a stream of `Entry` becomes a stream of `String`. Finally `collect(Collectors.toList())` gathers them in the order they came. The register itself is not changed.

## Writing The Solution

Read the input, call `lateNames`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: writing `>=` instead of `>`, or adding `sorted()` or `distinct()` that nobody asked for.

**`filter` chooses, `map` changes, and both keep the order.**
