## Problem

**How do you make an order that nobody can change, spot duplicates, and serve departments by priority?**

```text
Input               Output
6                   OK
s 5 OPD 2 100 200   OK
s 9 WARD 1 50       DUP
s 5 OPD 2 100 200   WARD 9 50
peek                WARD 9 50
serve               OPD 5 300
serve
```

The first order totals exactly 300, so it is allowed. The third has the same patient, department and doses, so it is a duplicate. `WARD` is declared before `OPD`, so patient 9 is served first.

## Understand The Problem

- A record is not deeply immutable: its array field can still be written.
- Only waiting orders count for `DUP`.
- A bad order is never stored.

> **Note:** `main` writes over the arrays on purpose, so a missing copy shows in later totals.

## Coming Up With The Solution

### Example 1: one buffer, two orders

Submit patient 8 with doses 40 and 60. The record clones them, so when the caller overwrites its buffer with ones, the stored total stays 100. Submit the same numbers again: a new record with its own array, equal by contents, so `DUP`. After `serve`, the same submit is `OK`.

**Why this example?** it needs both the copy and the content equality.

### Brute force

Keep one list and compare each new order with all waiting ones. With tens of thousands waiting that is about a billion comparisons.

### Optimal

The compact constructor checks the values and assigns `doses = doses.clone()`; the accessor returns another clone. `equals` uses `Arrays.equals` and `hashCode` uses `Arrays.hashCode`, so a `HashSet` finds duplicates at once. An `EnumMap` holds one `ArrayDeque` per department and walks them in declaration order, so `peek` takes the first non-empty queue. `serve` polls it and removes the order from the set.

## Writing The Solution

Make one `Pharmacy`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(q * k).

Common mistake: trusting the record's generated `equals` for an array, so that no duplicate is ever found.

**With an array in a record, copy in, copy out, and compare the contents.**
