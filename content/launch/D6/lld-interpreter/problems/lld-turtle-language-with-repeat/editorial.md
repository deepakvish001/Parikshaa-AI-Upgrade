## Problem

**Read a drawing text into steps that any turtle can run, as often as needed.**

```text
Input                                      Output
4                                          f3 r f3 r f3 r f3 r
read square repeat 4 { forward 3 right }   -1 2 W
log square
read hook forward 2 left forward 1
go hook
```

`square` calls forward 3 and right in each of 4 rounds. `hook` goes up 2, turns left and goes 1 to the west.

## Understand The Problem

- The text is read once. What stays is a tree of steps, and `Sequence` and `Repeat` are its branches.
- A step never keeps a turtle. The turtle comes with each `run`, so walking and writing need no change in the steps.
- `Repeat` knows only that its body is a `Step`, so the program's `Hop` fits.

> **Note:** Each rule of the language is one class. This is the Interpreter pattern on top of a Composite.

## Coming Up With The Solution

### Example 1: a small stair

In `repeat 2 { forward 1 repeat 3 { left } }` the reader meets the outer `repeat`, reads its inside with the same method, and there meets the inner one. The first `}` ends the inner list, the second the outer one. A run makes 2 times 4 calls, 8 in all.

**Why this example?** Two brackets show why the reading method calls itself.

### Brute force

Write out all moves while reading. The list grows with every repeat inside a repeat, and a step that is not text, like `Hop`, cannot be put into it.

### Optimal

Make one class for each kind of step and one for a list of steps. The reading method returns at its own `}`, so an inner `repeat` is just one more step in the list. `Repeat` holds a number and a body, and nothing in the tree changes in a run. That is why one step can serve many turtles.

```text
  TurtleReader --- makes ---> «interface» Step <------------+
  read(text)                   run(turtle)                  |
                               ^   ^    ^   ^               |
              +----------------+   |    |   +-------+       | steps,
              |            +-------+    |           |       | body
           Forward     Left, Right   Sequence     Repeat    |
              n                      steps 0..*   times     |
                                        |           |       |
                                        +-----------+-------+
  Step ---- calls ---> «interface» Turtle: forward, left, right
```

## Writing The Solution

Make one `TurtleReader`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(calls) for a run and the extra space is O(length of the text).

Common mistake: Counting down the field `times` inside `run`. The first run is right, the second finds 0.

**The tree says what to do; what happens in a run belongs to the run.**
