## Problem

**Keep the screens of an app so that visit, back and forward all work.**

```text
Input   Output
5 1     4
V 4     9
V 9     4
B 1     4
V 4     9
F 5
```

After visiting 4 and 9 and going back once, screen 4 shows. Visiting 4 changes nothing, so forward still reaches 9.

## Understand The Problem

- The screens form one line, and you stand on one of them.
- A visit of a different screen replaces everything ahead of you.
- Steps can be far larger than the history.

> **Note:** The same screen number can appear at several places in the line, so keep positions, not a set.

## Coming Up With The Solution

### Example 1: four screens and two jumps

Start on 1 and visit 2, 3, 4. Back 2 moves the position from 3 to 1, showing 2. Visit 8 cuts 3 and 4, giving 1, 2, 8. Forward 1 stays on 8.

**Why this example?** It shows both a jump of more than one step and the cut made by a new visit.

### Brute force

Keep two stacks and move one screen at a time. It is correct if it stops when a stack is empty, but long jumps back and forth cost the length of the history every time.

### Optimal

Keep one list and the position of the screen shown. Back is `max(0, at - steps)` and forward is `min(last, at + steps)`. A visit of a new screen removes what is after `at` and appends the screen.

## Writing The Solution

Make one `ScreenTrail`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:food-app-back-and-forward-run]]

The time complexity is O(1) for each operation and the extra space is O(q).

Common mistake: looping `steps` times although `steps` can be 10^9, or cutting the screens ahead when the visited screen is already shown.

**If moving through history only changes where you stand, move an index, not the items.**
