## Problem

**How do you move patients between waiting lines when a patient record cannot be copied and an iterator to it must keep working?**

```text
Input   Output
2 7     3 3 2
1 1     1
1 1     0 -1 -1
1 2     0 0
2 1 2   3 51616
5 2
6 1
5 1
```

Ward 1 holds 1 and 2, ward 2 holds 3. Moving the whole line puts 1 and 2 behind 3. The saved iterator of patient 1 still works, so the visit is counted, and ward 1 reports empty.

## Understand The Problem

- A patient is admitted once and is never made again.
- Each move says which end of the other line it goes to.
- The check number at the end depends on the order.

> **Note:** moving a line onto itself must be stopped before `splice`.

## Coming Up With The Solution

### Example 1: the last two leave

Take a line 4, 5, 6 and an empty one. Moving the last 2 starts at the end and steps back twice, to 5. The range from 5 to the end is spliced over: the first line is 4, the second 5, 6. Nothing was copied, only links changed.

**Why this example?** it shows that the moved patients keep their order.

### Brute force

Move patients one at a time until the line is empty. It gives the right answer, but each patient costs one step. When a line of fifty thousand goes back and forth fifty thousand times, that is billions of steps.

### Optimal

A `list` is a chain of nodes, and `splice` changes a few links. `to.splice(to.end(), from)` moves a whole line in constant time. With one more argument it moves one node, and with two iterators a range. No element is made or destroyed, so the desk's iterators stay valid. For the last `k`, walk back from `from.end()` at most `k` steps, stopping at `begin()`. Return early when `&from == &to`: splicing a whole list into itself is not allowed.

## Writing The Solution

Read the input, call `moveAll`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k + n) and the extra space is O(n + w).

Common mistake: erasing a patient from one list and adding a new one to the other. Here it does not compile, and elsewhere it silently breaks every saved iterator.

**In a list, move the node, not the value.**
