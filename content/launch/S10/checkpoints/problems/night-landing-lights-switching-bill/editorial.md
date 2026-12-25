## Problem

**Find the cheapest way to keep the runway lamps on for every landing of one night.**

```text
Input               Output
3 30 20             130
20:30 21:00 22:40
```

In sample 1 the second plane follows right on the first, and the 70 dark minutes before the third cost more than switching on again for 20.

## Understand The Problem

- A landing needs the lamps for d minutes, and needs of different planes may overlap.
- Times after midnight belong to the same night and come later.
- Staying on without a plane is allowed and is sometimes cheaper.

> **Note:** The minutes that planes need are paid in every plan. Only the dark gaps can be paid in two ways.

## Coming Up With The Solution

### Example 1: a plane on each side of midnight

Take d = 10, w = 3, and planes at `00:05` and `23:50`. Counted from 18:00 they are 365 and 350, so sorted: 350, 365. The first plane costs 3 + 10 = 13. The next starts 15 minutes later: 10 new needed minutes, and a dark gap of 5 which costs min(5, 3) = 3. The total is 26.

**Why this example?** It crosses midnight, so a wrong clock gives a different order, and its gap is cheaper to leave dark.

### Brute force

Mark every needed minute and walk the night one minute at a time with two states, on and off. It is correct, but more code than needed.

### Optimal

Turn each time into minutes after 18:00 and sort. Start the bill with w + d for the first plane. For each next plane, let step be the distance from the previous one. It adds min(step, d) new needed minutes. If step is larger than d, there is a dark gap of step - d minutes, and the cheaper of that gap and w is added. Each gap is separate, so choosing the smaller one every time is best.

## Writing The Solution

Read the input, call `cheapestNight`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-landing-lights-switching-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting the clock strings as they are, which puts 00:05 before 23:50.

**Fix the clock first, then decide each gap on its own.**
