## Problem

**Write one class that keeps two promises, and a house that uses each promise on its own.**

```text
Input                  Output
7                      1430
alarm desk 1430 both   10
wake desk 5            1
now desk               0
advance 20
times
rings
rings
```

The clock passes midnight and arrives at minute 5 on its way to 10, so it rings once. Taking the rings sets the count back to 0.

## Understand The Problem

- A wall clock has nothing to do with rings, and a door bell has no time. That is why there are two interfaces.
- `addClock` and `addAlarm` say the role. The class of the device says only what would be possible.
- The alarm side reads the time that the clock side moves, so both live in one object.

> **Note:** Splitting a wide interface into small ones by who uses them is called interface segregation.

## Coming Up With The Solution

### Example 1: a long weekend

An alarm clock stands at 300 with the alarm at 360. An advance of 3000 minutes needs 60 to the first ring. 2940 are left, which is two full days and a bit, so there are 3 rings. The time is 420.

**Why this example?** One call can ring many times, so a yes or no is not enough.

### Brute force

Make one interface `Device` with all methods. `WallClock` and `DoorBell` then fill in methods that mean nothing, and the house calls them all.

### Optimal

`AlarmClock` implements both interfaces over one private time. `House` keeps a list of clocks and a list of alarms, and the same object may stand in both. In `advance` find the minutes to the next ring, then add one ring for each full day after it.

```text
     «interface»                         «interface»
        Clock                               Alarm
    now, advance                 wakeAt, off, takeRings
     ^   ^    ^                      ^          ^
     |   |    +---- AlarmClock ------+          |
     |  SlowClock                            DoorBell
  WallClock

  House ---- 0..* ----> Clock        House ---- 0..* ----> Alarm
  addClock, addAlarm, advance, times, rings
```

## Writing The Solution

Make one `House`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d) for a house call and the extra space is O(d).

Common mistake: Asking inside `addClock` whether the clock is also an alarm. The house then counts rings that nobody asked it to count.

**Let each user see only the side it needs.**
