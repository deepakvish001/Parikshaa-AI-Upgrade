## Problem

**Give rules, storage and words a class each, so that one can be replaced while the others stay.**

```text
Input                Output
8                    1 g1 booked
book g1 hall 9 11    2 g2 clash
book g2 hall 10 12   3 g2 booked
book g2 hall 11 12   4 g2 moved
move g2 12 14        5 hall 9-11 g1
day hall             6 hall 12-14 g2
cancel g1            7 g1 cancelled
cancel g1            8 g1 unknown
day court            9 court free
```

The desk answers with single words, and the screen puts the id in front. `day` sends two lines for the hall and the line with `free` for the court.

## Understand The Problem

- The arrows go one way: the screen knows the desk, the desk knows the interface of the store, and the store knows nobody.
- The desk asks the store anew for every question, so two desks always agree.
- `all()` promises no order, so sorting is the desk's work.

> **Note:** `phone` uses the desk without a screen. That is possible only because the desk writes nothing.

## Coming Up With The Solution

### Example 1: a badminton court

The store holds a from 8 to 10 and b from 12 to 14. `move(a, 13, 15)` finds a, builds the wanted booking and compares it with b only. It clashes, so the store is not touched and a is still there from 8 to 10. `move(a, 9, 11)` overlaps only its own old time, so it becomes `moved`.

**Why this example?** The refused move shows why the check comes before the change.

### Brute force

Copy the old script and change the lines that touch the list. The overlap rule is now in two scripts. A mistake that is mended in one stays in the other.

### Optimal

Put all that touches the data behind three methods and all sentences in the screen. What is left in the desk is the domain: overlap, ids, order of checks. It runs on any store that keeps the interface's promise, also on one that makes new objects each time.

```text
  BookingScreen --------> BookingDesk --------> «interface»
   book, move              book, move           BookingStore
   cancel, day             cancel, day          add, remove, all
      |                    (the rules)            ^        ^
      v                                           |        |
  «interface»                              MemoryStore   RowStore
   Output                                                (the program's)
    line(text)
      ^
      |
  NumberedOutput (the program's)
```

## Writing The Solution

Make one `BookingDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) for a day, O(n) otherwise and the extra space is O(n).

Common mistake: Reading the store once in the constructor to save time. The desk then has a second truth, and it books an hour that the phone has already given away.

**The rules should not notice that the storage was replaced.**
