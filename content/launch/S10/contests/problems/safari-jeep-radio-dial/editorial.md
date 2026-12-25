## Problem

**Drive from camp 1 to camp n in the fewest minutes, counting both driving and dial turning.**

```text
Input      Output
4 4 3      14
1 2 5 1
2 4 5 10
1 3 4 3
3 4 10 3
```

The dial starts on 3, so the way through camp 3 needs no turn at all, while the way through camp 2 pays two large turns.

## Understand The Problem

- The dial stays where you left it, so the camp alone is not enough to describe where you are.
- A camp can have thousands of tracks, each with its own channel.
- The dial is only useful on channels of tracks at that camp.

> **Note:** Times can reach about 10^13, so they need 64 bits.

## Coming Up With The Solution

### Example 1: a turn through several channels

A camp has tracks on channels 2, 5 and 11, and you arrive on 2. Turning to 11 costs 9. In the chain it is 2 to 5 for 3 and 5 to 11 for 6, together 9. So the direct edge from 2 to 11 is not needed.

**Why this example?** It shows that links between neighbours in sorted order already give every turn its true cost.

### Brute force

Keep a best time for each camp and arriving channel and relax all tracks until nothing changes. It is correct but takes far too long on large parks.

### Optimal

A state is a camp with one of the channels of its tracks, plus the start state (1, s). There are at most 2m + 1 states. A track with channel c joins state (u, c) and state (v, c) with its driving time. Inside one camp, sort the channels and join each with the next one by their difference. Run Dijkstra from (1, s) and stop at the first state of camp n.

## Writing The Solution

Read the input, call `quickestDrive`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:safari-jeep-radio-dial-run]]

The time complexity is O(m log m) and the extra space is O(n + m).

Common mistake: joining every arriving channel with every leaving track at a camp, which is quadratic for a busy camp.

**When a switching cost is a distance on a line, a sorted chain replaces all pairs.**
