## Problem

**Choose the people of three stages, and who changes place at noon, so that the disk never overflows and every sheet is uploaded by evening.**

```text
Input
2
{"sheets": [60, 60, 60, 0, 0, 0], "rates": [[30, 10, 30], [30, 10, 30], [30, 10, 30], [30, 30, 10], [30, 30, 10], [30, 30, 10]], "noon": 3, "room": 120, "prices": [300, 300, 300], "move_price": 50, "budget": 3100}
{"sheets": [60, 60, 60, 0, 0, 0], "rates": [[30, 10, 30], [30, 10, 30], [30, 10, 30], [30, 30, 10], [30, 30, 10], [30, 30, 10]], "noon": 3, "room": 120, "prices": [300, 300, 300], "move_price": 400, "budget": 3600}

Output
{"scan": 2, "read": 6, "upload": 2, "move": 2}
staff:ok disk:ok evening:ok cost:ok
{"scan": 2, "read": 6, "upload": 4, "move": 0}
staff:ok disk:ok evening:ok cost:ok
```

Reading is slow until noon and upload after it. So 2 of the 6 readers change over instead of 2 new people being hired.

## Understand The Problem

- A pipeline is as fast as its slowest stage in that slot.
- Paper outside costs nothing. A sheet takes room from its scan until its upload.
- A sheet needs at least 3 slots, so the last sheets set the pace of all stages.

> **Note:** The judge does not compare your design with ours. It plays the same day with yours.

## Coming Up With The Solution

### Example 1: more scanners, fuller disk

Say 2 readers do 10 sheets each in a slot, and 80 sheets lie on paper. With scanning of 20 a slot, the scanned pile stays at 20. With scanning of 40 a slot it holds 40, then 60. The readers still finish after the same 4 slots.

**Why this example?** The faster stage did not bring the evening nearer. It only moved the pile from the free place to the dear one.

### Brute force

15 times 15 times 15 people with 29 moves are 97,875 designs, and each has to play the whole day.

### Optimal

What a stage hands on never depends on the stages after it. So work out the scanners once for each count, and the readers once for each count and move. Only the uploaders are left. More of them empty the disk sooner and never hurt, so halving finds the fewest that hold in 4 runs. The scanners cannot be treated like that: more of them help the evening and hurt the disk, so all counts are tried. Skip whatever is already dearer than the best design so far.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(scan · read · move · slots · log(upload)) and the extra space is O(slots).

Common mistake: Staffing each stage for its own worst hour. When the slow stage moves, the same people can move with it.

**Find the slowest stage of each hour, send the hands there, and do not let the stages before it run ahead.**
