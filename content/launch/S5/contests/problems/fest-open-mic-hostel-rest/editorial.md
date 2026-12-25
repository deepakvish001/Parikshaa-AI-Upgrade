## Problem

**Find the minute at which every act starts under the hostel rest rule.**

```text
Input   Output
5 2     0 3 1 2 5
0 1
0 1
1 2
1 3
5 2
```

Hostel 1 has to rest after minute 0, so two later acts from other hostels go before act 2. Act 5 signs up after everyone else has finished.

## Understand The Problem

- The rest rule is per hostel, so acts of one hostel keep their sheet order.
- The sheet decides between allowed acts, not the time somebody has waited.
- Minutes can reach about 5 times 10 to the power 13, so use 64-bit numbers.

> **Note:** Only the front act of each hostel can ever be next. That is what makes the choice small.

## Coming Up With The Solution

### Example 1: a gap on the stage

Take k equal to 3 and acts (0, A), (0, A), (2, B). Act 1 plays at minute 0. At minute 1 nobody is allowed, so jump to the sign-up at minute 2. Act 3 plays then. At minute 3 jump to minute 4, where hostel A is free, and act 2 plays.

**Why this example?** Two different events can end an empty stage, and the sooner one counts.

### Brute force

At each step scan the sheet for the first allowed act. With one hostel and 50000 acts this is about a billion steps.

### Optimal

Keep a queue of acts for each hostel. A min-heap holds the allowed hostels, keyed by their front act. After a performance the hostel joins a plain queue with the minute it is free again; since everyone rests equally long, this queue stays sorted. Before choosing, add new sign-ups and wake rested hostels. With an empty heap, jump to the sooner of the two next events.

## Writing The Solution

Read the input, call `stageTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-open-mic-hostel-rest-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: putting a rested hostel at the back of a plain line. It may hold an act that is higher on the sheet than the others.

**In a simulation, move the clock from event to event, never minute by minute.**
