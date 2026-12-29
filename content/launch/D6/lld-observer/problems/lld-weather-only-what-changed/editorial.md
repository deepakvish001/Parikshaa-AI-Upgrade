## Problem

**Push news to many displays so that each hears once, and only about parts it asked for that really changed.**

```text
Input                        Output
8                            2 roof[wind=5]
tape roof                    1
screen hall                  2 roof[wind=7]
subscribe roof 1 wind        temp=30 wind=7
subscribe hall 2 temp wind
measure 2 wind 5 rain 1
measure 1 temp 30
measure 1 wind 7
show hall
```

Wind reaches both displays, temp only the hall. The rain was measured, but no display asked for it.

## Understand The Problem

- "Changed" is a question to the station's own memory of the last readings.
- "Asked for" belongs to the pair of station and display, so it is a set beside each display.
- One measurement is one event: one `update` for a display, however many parts changed.

> **Note:** There are two styles of observer. In the pull style the display hears "something is new" and asks for itself. Here it is push: the news comes with the call.

## Coming Up With The Solution

### Example 1: two boards at a cricket ground

Board one asks for runs, board two for runs and overs. Runs 10 and overs 2 are measured: one gets runs, two gets overs and runs. Then runs 10 and overs 3: board one gets no call, and board two gets overs alone.

**Why this example?** The second measurement holds a part that is asked for but has not changed.

### Brute force

Send all readings to all displays. Every display must then keep old values and compare, and each is called when nothing in it changes.

### Optimal

`measure` first compares the readings with the stored values and makes the sorted list of changes. Then it stores the values. After that it goes through the displays and builds a new list from the changes that are in the display's set. An empty list means no call.

```text
  Station -- set of parts each -->  «interface»
  subscribe              0..*        Display
  unsubscribe                     update(changes) ---> Change
  measure                          ^          ^       part, value
                                   |          |
                                Screen       Tape
                                lines      (the program's)
```

## Writing The Solution

Make one `Station`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d · k + k log k) for a measurement of k parts and the extra space is O(d · p).

Common mistake: Giving away what you hold or holding what you were given. If two displays share one list, the first can spoil it for the second. If the station keeps the caller's map, its memory changes behind its back.

**Find the change once, choose for each listener, and give each its own copy.**
