## Problem

**How can each window keep its own count while all of them fill one box?**

```text
Input      Output
3 10       window 1
open       4 40
sell 1 4   40 0
close
```

The window sells `4` at fare `10`, so `cash` is `40`. `close_day` gives back `40` and leaves `0`.

## Understand The Problem

- The number after `sell` is that window's own count, not the station's.
- The second number is always the global `cash`.

> **Note:** the fare is read at the moment of the sale.

## Coming Up With The Solution

### Example 1: a fare rise between two sales

Open one window at fare `2`. `sell(3)` makes `mine` `3` and `cash` `6`. The master sets `fare` to `5`. `sell(-1)` makes `mine` `2`, and `cash` becomes `6 - 5 = 1`. `close_day()` returns `1` and sets `cash` to `0`; `mine` stays `2`.

**Why this example?** it shows the three lifetimes: the window's number, the shared box, and the fare read fresh.

### Brute force

Keep a list of counts in the main program and update it by index. It works, but the driver here asks for windows that are functions.

### Optimal

`mine` belongs to one call of `open_window`, and `sell` remembers it. Because `sell` assigns to it, declare `nonlocal mine`. `cash` belongs to the module and is assigned in `sell` and `close_day`, so both declare `global cash`. `fare` is only read, so it needs no declaration and always has its latest value.

## Writing The Solution

Read the input, call `open_window`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: assigning to `cash` without `global`; Python then treats it as a new local name.

**Assigning makes a name local unless you say `global` or `nonlocal`.**
