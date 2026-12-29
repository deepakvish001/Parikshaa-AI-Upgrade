## Problem

**Move a light round three colours, each held for its own number of ticks, with a way to set one by hand.**

```text
Input             Output
8                 RED 3
new chowk 3 2 1   RED 1
show chowk        GREEN 2
tick chowk 2      RED 3
show chowk
tick chowk 1
show chowk
tick chowk 3
show chowk
```

RED has 3 ticks. After 2 of them 1 is left, and one more brings GREEN with 2. The next 3 ticks are GREEN's 2 and YELLOW's 1, so RED is back with 3.

## Understand The Problem

- The state is a pair: which colour, and how many ticks it has left. One without the other is not enough.
- The holding times never change after the constructor. They are settings, not state.
- When the last tick of a colour passes, the next colour is there at once. `left()` therefore never says `0`.

> **Note:** The rule "after this comes that" together with the present colour is a small state machine.

## Coming Up With The Solution

### Example 1: a school gate

Times are 2, 5 and 1. After 1 tick RED has 1 left. The officer sets GREEN: 5 left. After 5 ticks YELLOW shows with 1, and after 1 more RED with 2.

**Why this example?** The jump comes in the middle of RED, and the light goes on round from the new colour.

### Brute force

Write an `if` for each colour in `tick`, with its number and its next colour inside. Then write the three numbers once more in `jump`. When one time changes, you must remember both places.

### Optimal

Look the time up by colour. `jump` sets the colour and gives it all its ticks. `tick` takes one tick away and, at zero, calls `jump` with the next colour. So the pair is always changed in one place, and the two parts always fit together.

```text
   Signal ---------------------> «enum» Colour
   - hold: Colour -> ticks  1    RED
   - colour, left                GREEN
   + colour(), left()            YELLOW
   + tick(), jump(colour)

   RED --> GREEN --> YELLOW --> RED   (when no tick is left)
```

## Writing The Solution

Make one `Signal`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a tick and the extra space is O(1).

Common mistake: Changing the colour but leaving the old ticks. The light then shows GREEN for as long as RED had left.

**Things that must change together should be changed by one method.**
