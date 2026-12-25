## Problem

**Keep a row of packets with adding, selling one by code and picking by position, each in constant time.**

```text
Input   Output
7       9
1 4     6
1 9     4
1 6
3 1
2 9
3 1
3 0
```

The shelf is 4, 9, 6, so the first pick gives 9. Selling 9 brings 6 into its place, so the next picks give 6 and 4.

## Understand The Problem

- The pick is given as a position, so the order of the row decides the answer.
- A sale takes the newest packet of the code.
- A sale of a code that is absent does nothing.

> **Note:** Moving a packet changes its position, not its age.

## Coming Up With The Solution

### Example 1: the last packet fills a hole

Put codes 2, 5, 2, 8 on the shelf. Sell code 5: position 1 becomes empty, and packet 8 moves there. The row is 2, 8, 2. Now sell code 2: the newest one is at position 2, the right end, so nothing moves.

**Why this example?** It shows both cases of a sale: with a move and without one.

### Brute force

Store the time of each packet and scan the row for the newest one of the code. With 100000 operations this is billions of steps.

### Optimal

A pick needs an array. To sell without searching, keep for each code the list of positions of its packets, oldest first; the newest is at the end. When the last packet moves into the hole, its list entry must change, so each slot also stores which entry it is. Then pop the entry, move the last packet, and write its new position. Every step is constant time.

## Writing The Solution

Read the input, call `shelf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-bag-with-random-pick-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: updating the last entry of the moved code, although the moved packet may be an older one.

**Fill a hole with the last item, and let every item know where it is recorded.**
