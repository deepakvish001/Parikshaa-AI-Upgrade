## Problem

**How can each farm register steps and build lines that stay as they were built?**

```text
Input                     Output
4                         ok
reg 1 boost add 5 2       built
build 1 1 - boost boost   24 1
run 1 10                  14 2
run 1 0
```

`boost` is `add` with `5` and `2` fixed. Two boosts turn `10` into `24`, and the counter of the line says `1`.

## Understand The Problem

- `limit` is keyword-only, so names and limit cannot be confused.
- Uses belong to one built line, and a new build starts again at `1`.

> **Note:** `0` is a real limit.

## Coming Up With The Solution

### Example 1: a limit in the middle

Register `up` as times `5` and `half` as `less` with `percent=50`. Build with limit `100`. `run(60)`: times gives `300`, cut to `100`; half gives `50`. Cutting only at the end would give `100` instead.

**Why this example?** it shows why the limit belongs inside the loop.

### Brute force

Keep descriptions of steps in lists and write each operation out with `if`. It works until a new kind of step appears.

### Optimal

`make_registry` holds a dict in a closure, fresh on every call. `register` collects extra arguments with `*args` and `**kwargs`. `build` takes names with `*names`, so `limit` after it is keyword-only. It copies the chosen tuples into a list, which freezes the line. `run` declares `nonlocal uses`, calls every step with the stored arguments and cuts after each call if `limit is not None`.

## Writing The Solution

Read the input, call `make_registry`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * names) and the extra space is O(q * names).

Common mistake: looking names up inside `run`, so later registrations change old lines.

**Decide what a closure captures: the thing itself, or the name to find it by.**
