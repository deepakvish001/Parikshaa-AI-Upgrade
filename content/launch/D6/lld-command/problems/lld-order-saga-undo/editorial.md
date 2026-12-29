## Problem

**Lead an order through its steps and take back what was done, without hiding an undo that failed.**

```text
Input              Output
7                  ok
step o1 pay 0 1    ok
step o1 pack 0 0   ok
step o1 ship 1 0   stuck
run o1             ship
failed o1          pay
stuck o1           stuck
state o1
```

Shipping fails. Pack is undone, the undo of pay fails, and the order says `stuck` and names pay.

## Understand The Problem

- A step that failed did nothing, so only the steps before it are undone.
- One failed undo must not keep the others from being tried.
- `stuck` is an honest state: somebody has to try again or look into it.

> **Note:** A saga is used where no single commit covers everything: money, parcels and mails lie in different systems, so each step brings its own way back.

## Coming Up With The Solution

### Example 1: a school trip

Book the bus, book the lunch, buy the tickets. The tickets fail. Lunch is called off first, but nobody answers, so lunch is kept as stuck. The bus is called off all the same. A retry calls only the lunch, and then the trip is undone.

**Why this example?** The bus shows why the work goes on after a failed undo.

### Brute force

One long method with nested ifs, each branch undoing the steps before it. With k steps it holds about k² undo calls, and a failed undo has no place to be noted.

### Optimal

Each step is an object with `act` and `undo`. One private method undoes a given list and keeps those that failed; `run`, `cancel` and `retry` only hand it different lists. Trying again and again is not the saga's work: `Patient` wraps any step and looks like one.

```text
   Saga ------ steps, stuck ------> «interface» Step <-----+
   add, run, cancel,        0..*     name(), act(),        |
   retry, state,                     undo()                | 1
   failedAt, stuck                    ^        ^           |
                                      |        |           |
                                   Errand   Patient -------+
                             (the program's)  tries

   new -> done -> undone or stuck      (cancel)
   new -> undone or stuck              (a step failed)
   stuck -> undone                     (retry)
```

## Writing The Solution

Make one `Saga`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a run, a cancel or a retry of k steps and the extra space is O(k).

Common mistake: Keeping only the names of the stuck steps, or stopping at the first failed undo. In the first case nothing can be tried again, in the second the money stays taken and nobody knows.

**Plan the way back for each step, and say it openly when the way back is blocked.**
