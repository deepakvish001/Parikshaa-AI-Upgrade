## Problem

**How do you build one row per counter with four different summaries, each under its own name?**

```text
Input       Output
1           2
4           chai 2 5 50 4
dosa 2 40   dosa 2 5 170 3
chai 1 10
dosa 3 30
chai 4 10
```

The two `chai` slips hold 1 and 4 plates at 10 rupees, so there are 5 plates, 50 rupees and a biggest slip of 4. The two `dosa` slips hold 5 plates worth 170 rupees.

## Understand The Problem

- The price can differ from slip to slip, even at one counter.
- `slips` counts rows, while `plates` adds up the values of `qty`.

> **Note:** the money must be worked out on each slip before anything is added.

## Coming Up With The Solution

### Example 1: two prices at one counter

A counter has two slips: 1 plate at 100 rupees and 5 plates at 10 rupees. The money column is 100 and 50. Grouping gives `slips` 2, `plates` 6, `rupees` 150 and `biggest` 5. Multiplying all 6 plates by one price would give 600 or 60, both wrong.

**Why this example?** it shows that adding first and multiplying later loses which plate had which price.

### Brute force

Collect the counter names, then for every name walk all the slips again and add. It is correct, but with many counters the same slips are read again and again, and the code for each column is written by hand.

### Optimal

First make a column `money` with `assign`, which leaves the given frame unchanged. Then group by `counter` and call `agg` once. Every keyword becomes an output column, and its pair says which column to read and which function to apply. With `as_index=False` the key stays a column, and `groupby` already sorts the keys.

## Writing The Solution

Read the input, call `counter_summary`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using `sum` of the plates times a single price, or counting with `nunique`, which ignores repeated values.

**One `agg` call, one keyword for each column you want.**
