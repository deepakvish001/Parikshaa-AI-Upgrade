## Problem

**Find the lowest village above all homes, and the total roads walked to it.**

```text
Input               Output
8                   2 4
1 2 3 4 5 -1 -1 6
3
6 4 5
```

In sample 1 village 4 has two homes under it (4 and 6), and village 2 has all three. So 2 is the meeting place. The farmer of 6 walks 2 roads, the others 1 each, 4 in all.

## Understand The Problem

- A home counts as lying on its own way up.
- The villages above all homes form one line from the head village.
- The total adds every farmer's walk, so a shared road counts many times.

> **Note:** The meeting village may itself be a home, and that farmer walks nothing.

## Coming Up With The Solution

### Example 1: counting from below

Take `1 2 3 4 5 6 7` with homes 4, 5 and 7. Villages 4, 5 and 7 hold 1 each. Village 2 gets 2 and village 3 gets 1. Village 1 gets 3, which is all. It is the meeting place. The total is 1 + 1 + 1 on the lower roads and 2 + 1 above, giving 6.

**Why this example?** Two farmers share the road from 2 to 1, so it is counted twice.

### Brute force

Test every village by climbing from every home, then add the walks. With thousands of homes on a long line this is hopeless.

### Optimal

Start each home with count 1. Go through the villages from the bottom to the top and add each count to the parent. The first village, going this way, whose count is `k` is the meeting place. The road above a village with a count below `k` is walked by exactly that many farmers, so add the count to the total. One pass, O(n).

## Writing The Solution

Read the input, call `meetingPlace`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:village-meeting-place-on-the-h-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: finding the meeting place of just the first two homes, or counting a shared road once.

**A count per subtree answers both where a group meets and how far it walks.**
