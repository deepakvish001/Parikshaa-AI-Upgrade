## Problem

**Count the puffs from all leaks that have reached a cave up to a minute.**

```text
Input    Output
4 6      0
1 1 2    5
2 1 3    18
1 1 4
3 4 2
1 4 3
2 6 4
3 8 2
3 20 2
```

At minute 8 the leak in cave 4 is already sealed, but its puff from minute 6 is still on its way to cave 2. Only the puffs 2 to 5 are there.

## Understand The Problem

- The number of puffs grows with time even when nothing new opens.
- Lines with the same minute are allowed; such a leak has sent nothing yet.
- A cave can leak many times.

> **Note:** The questions come in order of time, but they can be answered in any order.

## Coming Up With The Solution

### Example 1: one leak, sealed later

A leak opens at 10 and is sealed at 14; a cave is 6 minutes away. At minute 18 an open leak would give 18 - 10 - 6 = 2 puffs, and the part after 14 gives max(0, 18 - 14 - 6) = 0. So 2 arrive. At minute 30 it is 14 - 10 = 4.

**Why this example?** It shows that sealing is the same as a second leak that is taken away.

### Brute force

Walk from the asked cave to every leak. With 50000 lines and a long mine these are billions of steps.

### Optimal

Each line of kind 1 or 2 is a source with a sign and the value `max(0, t - a - d)`. Pick a centre `c` that cuts the mine into parts of at most half the size. By way of `c`, the distance is `far(source) + far(v)`. So the value is above 0 only if `a + far(source) < t - far(v)`. Sort the sources by the left side; a binary search and prefix sums of signs and minutes give the sum. Pairs on the same side of `c` do not pass `c`, so subtract the same count made for each side alone. Then go on inside the sides. A line that comes later has `a ≥ t` and gives 0, so the order of the lines needs no care.

## Writing The Solution

Read the input, call `puffsArrived`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gas-puffs-that-reached-a-cave-run]]

The time complexity is 1.5 and the extra space is O(n + q).

Common mistake: forgetting to subtract the pairs on the same side. Their way through the centre is a detour.

**If an event only switches something off, try to write it as a second event with a minus sign.**
