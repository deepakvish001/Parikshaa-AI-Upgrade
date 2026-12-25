## Problem

**Which enum and functions keep the state of every bed correct through a list of events?**

```text
Input   Output
2 4     TAKEN
a 1     TAKEN refused
a 1     CLEANING
d 1     CLOSED
r 2     FREE 0
        TAKEN 0
        CLEANING 1
        CLOSED 1
```

Bed 1 goes from `FREE` to `TAKEN`, refuses a second admit, and becomes `CLEANING` after the discharge. Bed 2 is free, so a repair closes it.

## Understand The Problem

- Every event is checked against the present state of its bed.
- The count lines follow the order of the names in the enum.

> **Note:** `r` is allowed from two states, all other events from exactly one.

## Coming Up With The Solution

### Example 1: a repair in the middle of cleaning

Take one bed. `a` makes it `TAKEN`. `r` is refused, because a bed with a patient cannot be repaired. `d` makes it `CLEANING`. Now `r` works and it is `CLOSED`. `a` is refused. `o` gives `CLEANING`, not `FREE`.

**Why this example?** it shows both refusals and the two special rules.

### Brute force

Store a text such as `"FREE"` for each bed and use `strcmp` in every rule. It is fast enough here, but a spelling mistake in one text is not noticed by the compiler and the rule just never matches.

### Optimal

An enum makes each state a named whole number, so `==` and `switch` work and the compiler knows the names. The order of the names fixes their values 0 to 3, and `STATE_COUNT` after them equals 4, so the loop over all states needs no other number. `applyEvent` takes a pointer, because it must change the bed of the caller, not a copy.

## Writing The Solution

Read the input, call `applyEvent`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + n) and the extra space is O(n).

Common mistake: changing the state without first checking the present one, so a closed or dirty bed gets a patient.

**Give each state a name in an enum and allow each change only from the states that permit it.**
