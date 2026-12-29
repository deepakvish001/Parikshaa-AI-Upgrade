## Problem

**Make a reader whose files are closed on every way out.**

```text
Input                      Output
5                          open gate
file gate open shut open   close gate
count gate                 3
first gate 5               open gate
count tank                 close gate
state                      open shut open
                           missing tank
                           -1
                           reads 8 open 0
```

`count` reads three lines and then hears that there are no more. `first` with 5 does the same. The missing file gives -1 and is not closed.

## Understand The Problem

- A handle of 0 means that nothing was opened, so nothing may be closed.
- The end of the file, a `false` of the task and an error are three ways out.
- The task may open a file itself, so two handles can be alive at once.

> **Note:** When methods work only in one order, and nothing but memory protects that order, we speak of temporal coupling.

## Coming Up With The Solution

### Example 1: a file with the lines `sun`, `rain`, `fog`

A task wants to stop at `rain`. The reader opens, hands over `sun` and `rain`, hears `false` and closes: two reads. If the task throws at `rain` instead, the close comes first and then the error goes on.

**Why this example?** Both ways leave the loop in the middle, where a close is easily missed.

### Brute force

Write open, loop and close into each method. It works on the straight way. Then somebody adds an early return, and one file stays open.

### Optimal

Only `each` knows the store's order. The handle is its own variable, so calls inside calls do not disturb each other, and the close stands in `finally` or in a destructor. `count` and `first` only bring a task and cannot get the order wrong.

```text
  before:   caller --> LogFile: open, nextLine, close
                       right only in this order

  after:    caller --> SafeReader ---------> «interface» Store
                       each(name, task)       open(name)
                       count(name)            next(handle)
                       first(name, n)         close(handle)
                          |
                          v
                       task(line): go on or stop
```

## Writing The Solution

Make one `SafeReader`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(l) for a file of l lines and the extra space is O(1) besides the answer.

Common mistake: Keeping the open handle in a field. One read works, but the second `each` inside a task overwrites the handle of the first.

**Do not write down the right order for your callers; make it the only one.**
