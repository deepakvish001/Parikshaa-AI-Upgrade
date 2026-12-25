## Problem

**How do you serve patients by severity and arrival, and still find any one of them by id?**

```text
Input   Output
7       yes
1 8 2   yes
1 3 5   yes
1 6 5   8
5       3
2       yes
3 8 5   8
2
```

`3` and `6` share severity `5`, and `3` came first. Patient `8` has the lowest, so `last` shows it. After its severity rises to `5`, its old arrival time puts it before `6`.

## Understand The Problem

- Order: higher severity, then earlier arrival.
- A change of severity does not change the arrival time.
- A patient who returns counts as a new arrival.

> **Note:** one structure answers "who is next", the other "where is this id". Every function must update both.

## Coming Up With The Solution

### Example 1: a change that jumps the queue

`A` arrives with severity `2`, then `B` with `7`. The set holds `B`, `A`. To raise `A` to `7`, erase `(2, 1)`, change it to `(7, 1)` and insert it. Its token `1` is smaller than `2`, so the set now holds `A`, `B`.

**Why this example?** writing the new severity only into the map would leave `A` behind.

### Brute force

Keep a map by id and read it all for `call` and `last`. With `40000` waiting and `40000` questions that is far too slow.

### Optimal

Give each arrival a growing token. Store `Ticket{severity, token, id}` in a `set` whose comparator puts higher severity first and then the smaller token. The token is unique, so no two tickets compare equal and none is dropped. `begin()` is the next patient, `rbegin()` the last. A `map` from id to ticket finds what to erase.

## Writing The Solution

Make one `Ward`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: a comparator that compares severity only. A `set` calls two elements the same when neither comes before the other, and silently refuses the second.

**Two indexes, always changed together.**
