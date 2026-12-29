## Problem

**Keep one object for each key, make it at the first ask, and let two keys lead to the same object.**

```text
Input         Output
8             notes
add 5 map     1
add 2 notes   1
add 2 bill    2 5
next 2        2
waiting 2
waiting 5
floors
made
```

Floors 5 and 2 ask for the first time, so two printers are made, each with its own line. Later asks find them again.

## Understand The Problem

- The map is static: it belongs to the class. The waiting line is a field: it belongs to one printer.
- `forFloor` is the only place that makes a printer, so the count cannot go wrong.
- Asking can make something. That is why `share` checks first and asks afterwards.

> **Note:** This is a singleton with a key, sometimes called a multiton.

## Coming Up With The Solution

### Example 1: lockers in a gym

`share 12 11` makes the printer of floor 11 and puts it behind 12 too. `add 12 plan` and `next 11` prints `plan`. `share 11 4` is refused, because 11 has a printer, and floor 4 stays without one: `made` is 1.

**Why this example?** Two keys, one object and one refusal show all the rules in four steps.

### Brute force

Write one static field and one `if` for each floor. Thirty floors make thirty copies of the same lines, and "use the printer of floor 5" has no place to stand.

### Optimal

The key is data, so let it be data: a map from floor to printer. Asking looks in the map and makes the printer when the place is empty. Sharing stores the same object under a second key, and no printer notices. `floors()` builds a new list, so the caller may do with it what he likes.

```text
  Printer (static side)              Printer objects
  - byFloor                          - home
      2 ------------------------->   - papers (its own line)
      5 ----------------+            + home, add
      9 --------------+ |            + printNext, waiting
                      | |
                      +-+-------->   printer made for floor 5
  + forFloor, share
  + floors, made
```

## Writing The Solution

Make one `Printer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a command, O(f log f) for the list and the extra space is O(f) for f floors.

Common mistake: Copying the printer for the second floor. Both lines look right at the moment of sharing, and part with the next paper.

**To share is to store the same object twice, not to make two that look alike.**
