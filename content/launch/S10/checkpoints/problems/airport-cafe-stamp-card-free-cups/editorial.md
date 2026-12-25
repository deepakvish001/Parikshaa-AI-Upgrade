## Problem

**Count the free cups under the stamp card rules.**

```text
Input               Output
7 2 10              2
1 4 9 11 12 15 30
```

The first card opens on day 1, fills on day 4 and pays on day 9. The next opens on day 11 and pays on day 15.

## Understand The Problem

- A card belongs to its opening day, not to its last stamp.
- It works for exactly `d` days.
- The free cup ends the card and starts nothing.

> **Note:** Days can repeat, and the last day can be a billion, so never loop over the calendar.

## Coming Up With The Solution

### Example 1: a card that dies full

Let `k` be 2 and `d` be 3, with visits on days 1, 2 and 4. The card gets two stamps, but day 4 is past day 3. So the cup on day 4 is paid and opens a new card.

**Why this example?** A full card is still useless after its last day.

### Brute force

Step through every day and serve its cups. With days up to a billion this is too slow.

### Optimal

Keep `opened` and `stamps`. At a visit on `day`, first drop the card if `day - opened >= d`. Then, if it has `k` stamps, count a free cup and set the stamps to 0. Otherwise add a stamp, and if it is the first one, set `opened = day`. Each visit takes constant time.

## Writing The Solution

Read the input, call `freeCups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:airport-cafe-stamp-card-free-c-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: letting old stamps drop one by one, as in a moving window of `d` days.

**Store only what the next step needs, and check expiry before anything else.**
