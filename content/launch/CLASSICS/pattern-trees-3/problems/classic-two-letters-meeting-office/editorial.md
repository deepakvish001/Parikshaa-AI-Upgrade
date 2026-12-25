## Problem

**For two starting offices, find the first office that lies on both upward ways.**

```text
Input         Output
6 2           1
0 1 1 2 2 4   2
3 4
6 5
```

Office 3 goes to 1, and office 4 goes to 2 and then 1. They share office 1 first. Offices 6 and 5 both reach office 2, which is their first shared office.

## Understand The Problem

- `up[i]` is the next office above `i`, and `0` means there is none.
- A way includes its starting office.
- Ways that end at different head offices share nothing, so the answer is `0`.

> **Note:** Once two ways meet, they stay together to the head office. So they differ only before the meeting office.

## Coming Up With The Solution

### Example 1: two ways of different length

Let way A be 7, 4, 1 and way B be 9, 8, 5, 4, 1. The first pointer visits 7, 4, 1, 0, 9, 8, 5, 4. The second visits 9, 8, 5, 4, 1, 0, 7, 4. After seven steps both stand on office 4.

**Why this example?** The private parts have lengths 1 and 3. Switching ways cancels this difference.

### Brute force

Put the whole way of `a` in a set and walk up from `b` until an office is in it. It is fast, but the set can hold 100000 offices, and the old computer has no room for it.

### Optimal

Let the ways have their own parts of length p and r, then a shared part of length s. The first pointer walks its way, one step on the value 0, and then the other way. So it reaches the meeting office after p + s + 1 + r steps. The second pointer needs r + s + 1 + p steps, which is the same number. If nothing is shared, both become 0 together at the end, so the loop still stops.

## Writing The Solution

Read the input, call `meetingOffice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-two-letters-meeting-of-run]]

The time complexity is O(q · n) and the extra space is O(1) extra.

Common mistake: restarting a pointer at its own start, or restarting while it still stands on the head office. Then ways that never meet keep the loop running for ever.

**Walk both ways in turn, and the difference in length takes care of itself.**
