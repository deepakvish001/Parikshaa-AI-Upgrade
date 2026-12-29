## Problem

**Lead the caller through from, to and date in that order, then let the options come freely.**

```text
Input                Output
7                    pune goa day 12 seat chair meal none for asha
leave a a pune       not-now
go a a goa
day a a 12
passenger a a asha
seat a a chair
ticket a
ticket b
```

Each call in `a` gives the next kind of step, until an `OptionStep` can make the ticket. Place `b` is at the start, and its class has no `build()`.

## Understand The Problem

- The stage is not a number in a field. The stage is the class of the object.
- In Java and C++ a wrong order does not even compile. In Python and JavaScript the method is simply not there.
- A step is never written to after its constructor, so it can be kept and shared.

> **Note:** This shape is called a staged builder.

## Coming Up With The Solution

### Example 1: one start, two trips

Leave from surat and keep that step. From it, `goTo("delhi")` gives one `DateStep` and `goTo("pune")` another. Day 7 on the first gives surat to delhi on day 7. The second still waits for its date.

**Why this example?** Both trips share a beginning, and neither knows of the other.

### Brute force

Write one class with all methods, a stage number and an `if` in each method. It works, but the editor offers `build()` from the first moment and the mistake shows only when the program runs.

### Optimal

Write four classes. Each constructor takes what is known so far, and each method makes the next object from that and its own argument. The check of the two cities stands in `goTo`, the first moment when both are known. `passenger` makes a new list with one more name.

```text
  FromStep --leaveFrom--> ToStep --goTo--> DateStep
                                              |
                                              | onDay
                                              v
        seat, meal, passenger  +---------> OptionStep
        (each a new step)      |              |  |
                               +--------------+  | build
                                                 v
                                              Ticket
```

## Writing The Solution

Make one `FromStep`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for a step with n names and the extra space is O(n) for a step.

Common mistake: Letting `seat` write into the step and return the same object. One chain looks right. Two tickets from one kept step then both get the last seat.

**Let the type say what may come next.**
