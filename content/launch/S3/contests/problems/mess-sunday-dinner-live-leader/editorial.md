## Problem

**After every vote message, find the dish with the most votes, preferring the one whose count is oldest.**

```text
Input   Output
3 3 6   2
1 2     2
2 3     3
3 3     2
3 2     2
2 0     2
1 0
```

Dishes 2 and 3 tie at one vote after message 2, and dish 2 got there first. After message 4, dish 2 has two votes and dish 3 has one.

## Understand The Problem

- Each student counts once, so keep her current dish.
- A dish's time is the moment its number of votes last changed, up or down.
- With no votes at all the answer is `0`.

> **Note:** A move changes two dishes. The old one changes first, so if both end level, the old one has held the number longer.

## Coming Up With The Solution

### Example 1: a leader that falls into a tie

Students 1 and 2 vote for dish 5 and student 3 for dish 8. Dish 5 leads with 2. Student 1 takes her vote back. Both dishes have 1 vote. Dish 8 has had 1 since message 3, dish 5 only since message 4, so dish 8 leads.

**Why this example?** The leader loses without any other dish gaining, which a "best so far" variable cannot see.

### Brute force

After each message look at all dishes. With 60000 dishes and 60000 messages that is 3.6 billion steps.

### Optimal

Give every change of a count a new time. Keep (votes, time, dish) in an ordered set and replace the entry of a dish when it changes; the first entry, with most votes and then oldest time, is the answer. A heap works too: push new entries and, before reading the top, pop those whose time is not the dish's latest time.

## Writing The Solution

Read the input, call `voteLeaders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mess-sunday-dinner-live-leader-run]]

The time complexity is O(q log q) and the extra space is O(n + d + q).

Common mistake: updating the time only when a dish gains a vote.

**When the largest value can also fall, keep all values in order, not just the winner.**
