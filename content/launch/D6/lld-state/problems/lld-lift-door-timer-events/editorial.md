## Problem

**Drive a door by events, with a state object that decides what each event means.**

```text
Input           Output
12              closed
door left 3 5   opening
state left      open
call left       closing
wait 2          closed
state left      open@0 stop@3 close@8 stop@11
wait 1
state left
wait 5
state left
wait 3
state left
motor left
```

One call starts it all. The timers then move the door through open, closing and closed, and the motor's list shows the seconds 0, 3, 8 and 11.

## Understand The Problem

- What happens on entering a state is written once in `enter`, whichever arrow leads there.
- The door waits for at most one timer. `go` forgets its number before the new state may ask for another.
- The beam and the count live in the door, because several states need them.

> **Note:** Motor and timer come from outside, so a test can use its own clock and nobody has to wait.

## Coming Up With The Solution

### Example 1: the goods lift of a market building

The door opens in 2 seconds and stays for 4. At second 5 somebody presses the button, so it waits for timer 3 and no longer for timer 2. At second 6 timer 2 ends: the number is wrong and nothing happens. At second 9 timer 3 ends and the door closes.

**Why this example?** The late signal was harmless without any cancelling.

### Brute force

Write each event as an `if` over the state's name and call motor and timer on every path. There are six states and six events, and a forgotten path shows only when two events come close together.

### Optimal

Give each state a class that overrides only the events it cares about; the base class ignores the rest. `go` is the only way into a state, so entering is always complete. The choice between open and held stands once in `standOpen`.

```text
  «interface» Motor <---- LiftDoor ----> «interface» Timer
  open, close, stop       beam, count,   after(seconds)
                          waited number
                             |  1
                             v
                         DoorState
                 enter, call, close, block,
                   clear, reset, timeUp
                             ^
     +--------+--------+-----+--+---------+--------+
  Closed   Opening   Open     Held    Closing    Alarm
```

## Writing The Solution

Make one `LiftDoor`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for an event and the extra space is O(1) for a door.

Common mistake: Treating every `timeUp` as the present one. It passes as long as nobody presses a button, and later closes the door too early.

**Let states react, let the door remember, and check every late signal.**
