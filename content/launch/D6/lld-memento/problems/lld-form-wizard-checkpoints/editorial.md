## Problem

**Let a form return to an earlier moment exactly, and go on from there on another way.**

```text
Input                       Output
9                           yes food
way start any any food      yes
way start stay yes hostel   yes
mark begin                  yes hostel
forward                     stay=yes
back begin                  2
fill stay yes
forward
form
asked
```

`begin` holds the page `start` and an empty form. After the return, one new answer is enough to open another page.

## Understand The Problem

- The state of a wizard is the page **and** the form. One without the other is a state that never existed.
- The route belongs to somebody else. Its answer today says nothing about its answer an hour ago.
- Checkpoints form one line. Going back to one cuts the line after it.

> **Note:** Each checkpoint is a memento: made by the wizard, read by the wizard, kept in order.

## Coming Up With The Solution

### Example 1: a trip form with two ways

Fill `bus=yes`, mark `m`, fill `bus=no`, mark `n`. Go back to `m`: the form says `yes` and only `m` is left. Fill `food=egg` and go back to `m` again: `food` is gone.

**Why this example?** The first return tests the copy in `mark`, the second the copy in `goBack`.

### Brute force

Write down the steps and repeat them from the first page. It costs more with every step, asks the route again, and ends on a wrong page when a rule has changed.

### Optimal

Keep a list of checkpoints, each with a name, the page and a copied form. `mark` removes an old one of that name and adds at the end. `goBack` finds the name, copies the state out and cuts the list after it.

```text
                 asks once a step      «interface»
     Wizard  ----------------------->    Route
  page, fill, form                     next(page, form)
  forward                                  ^
  mark, goBack, marks                      |
       |                               the program's route
       | 0..*  oldest first            (rules may change)
       v
   Checkpoint
   name, page
   copied form
```

## Writing The Solution

Make one `Wizard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f) to mark or go back with f fields and the extra space is O(c · f) for c checkpoints.

Common mistake: Treating checkpoints as undo steps and removing the one you return to. A checkpoint is a place, not a step: you may come back many times.

**Store the state you want back, not the road that led to it.**
