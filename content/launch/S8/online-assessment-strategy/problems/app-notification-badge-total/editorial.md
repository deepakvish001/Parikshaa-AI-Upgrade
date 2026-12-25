## Problem

**After each notification event, print the unread total of the apps that are not muted.**

```text
Input   Output
2 6     1
P 1     2
P 2     1
M 1     1
P 1     3
M 1     1
R 1
```

Two pings give 1 and 2. Muting app 1 drops the badge to 1. Its next ping is hidden, and unmuting shows 3. Reading app 1 leaves 1.

## Understand The Problem

- Each app has two facts: unread count and muted or not.
- Muting hides, it does not delete.
- Every event needs its own output line.

> **Note:** With 100000 events, print all lines at once, not one flush per line.

## Coming Up With The Solution

### Example 1: one app with a mute in the middle

One app gets `P 1`, then `M 1`, `P 1`, `M 1`. The badge shows 1, then 0, then 0, then 2.

**Why this example?** The second notification arrives while the app is muted, which is the case people forget.

### Brute force

After each event, go over all apps and add the unread counts of those not muted. With 100000 apps and 100000 events that is 10 billion steps, so only small tests pass. Submit it first if you are short of time, then improve.

### Optimal

Only the touched app can change the total. Take its old share away (0 when muted), apply the event, then add its new share. Each event costs a few steps.

## Writing The Solution

Read the input, call `badgeTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:app-notification-badge-total-run]]

The time complexity is O(k + q) and the extra space is O(k).

Common mistake: updating the total inside each event type by hand. One forgotten mute case gives wrong numbers later.

**When one item changes, fix the total by that item alone.**
