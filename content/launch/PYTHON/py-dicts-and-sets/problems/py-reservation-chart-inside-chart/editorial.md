## Problem

**Book and free seats in a three-level dictionary without ever leaving an empty level behind.**

```text
Input                  Output
5                      booked
book 12001 S2 7 asha   taken
book 12001 S2 7 ravi   trains=1 S2=1
show 12001             asha
cancel 12001 S2 7      trains=0 -
show 12001             0 0
```

Seat 7 of S2 goes to asha, so ravi is refused. Freeing it empties the coach and then the train, so the report says there are no trains.

## Understand The Problem

- The keys are train, coach and seat, one level each.
- A report counts the keys, so an empty dictionary left behind is visible.

> **Note:** looking up a seat must not create anything.

## Coming Up With The Solution

### Example 1: one coach empties

Book seat 3 in S1 and seat 4 in S5 of one train. The train now holds two coaches. Cancel seat 3: the seat leaves S1, S1 is empty, so S1 is deleted. The train still holds S5, so the train stays. A cancel for S9 then finds nothing and changes nothing.

**Why this example?** one level is removed and the one above it is not.

### Brute force

Keep every booking in one flat list and search it for each command. With 25000 commands that is hundreds of millions of steps. The same happens if you walk the whole chart to find one seat.

### Optimal

Each level is found by its key in one step. While booking, `setdefault` creates the train and the coach only when they are missing. While cancelling, `get` with an empty default looks without creating. After `pop`, delete the coach if it is empty, and only then check the train.

## Writing The Solution

Read the input, call `book`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: using `setdefault` or `defaultdict` while only looking, which fills the chart with empty entries.

**Create levels when you write, look with `get`, and remove what becomes empty.**
