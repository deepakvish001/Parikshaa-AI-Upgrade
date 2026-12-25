## Problem

**At which different stops did someone pay enough?**

```text
Input      Output
4 10       2
Depot 15   depot
depot 20   park
Market 0
park 10
```

Two tickets name the depot in two spellings, so it is one stop. Market is out because its fare is 0. Park is in because 10 is not below 10.

## Understand The Problem

- One good ticket is enough for a stop.
- Spellings that differ only in case are one stop.
- A set has no order, so the program sorts before printing.

> **Note:** the empty set is written `set()`, while `{}` is an empty dictionary; a comprehension with no matches still gives a set.

## Coming Up With The Solution

### Example 1: two spellings, one cheap stop

Take `min_fare = 8` and the tickets `Gate 9`, `gate 12` and `Lake 3`. The first passes and adds `gate`. The second passes and adds `gate` again, which changes nothing. `Lake` fails. The set is `{'gate'}`.

**Why this example?** it shows that lowering first is what makes the two gates one.

### Brute force

Keep a list and, for every passing ticket, check `name not in stops` before you append. The check walks the list, so with `n` tickets and `s` stops the cost grows like `n * s`.

### Optimal

A set keeps each value once and finds it quickly. A set comprehension has one expression in curly braces: here `stop.lower()`. The loop unpacks `stop, fare`, and the `if` keeps fares of `min_fare` or more. Lowering happens before the value enters the set, so the set can see that the spellings match.

## Writing The Solution

Read the input, call `paid_stops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + s log s) and the extra space is O(s).

Common mistake: lowering the names after building the set, or not at all, so one stop is counted twice.

**Clean the value first, then let the set remove the repeats.**
