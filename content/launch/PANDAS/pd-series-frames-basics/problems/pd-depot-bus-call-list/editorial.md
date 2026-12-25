## Problem

**How do you return the rows of the called buses in the order of the call?**

```text
Input           Output
1               bus route seats
3 2             0 30 College 52
12 Station 40   1 12 Station 40
7 Market 32
30 College 52
30 12
```

Bus 30 is called before bus 12, although 12 stands above it in the table, and the new labels count from 0.

## Understand The Problem

- The order of `asked` decides the order of the rows, not the order of the table.
- The result needs the column `bus` again and fresh labels `0, 1, 2, …`.

> **Note:** a number may be called twice.

## Coming Up With The Solution

### Example 1: a call that goes backwards

Take buses 2, 4, 6 and the call `6 2 6`. Set `bus` as the index, so the labels are 2, 4, 6. `loc[[6, 2, 6]]` gives three rows labelled 6, 2, 6. `reset_index` moves those labels into the column `bus` and numbers the rows 0, 1, 2.

**Why this example?** the call is out of order and repeats a bus.

### Brute force

For every called number, scan the table and copy the matching row. It costs n times k steps.

### Optimal

The index of a DataFrame is its row labels. `set_index("bus")` makes the bus numbers the labels, `loc` takes a list of labels and returns rows in exactly that order, and `reset_index` puts the labels back as the first column and makes a new index from 0.

## Writing The Solution

Read the input, call `call_list`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + k) and the extra space is O(n + k).

Common mistake: filtering with `isin`, which keeps the table's order and cannot repeat a row.

**Set the index to look rows up, reset it to get an ordinary table back.**
