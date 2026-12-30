## Problem

**Bring every slip from the centre to the office so that both totals agree in the end, whatever is lost, repeated or restarted.**

```text
Input             Output
7                 waiting 2
milk s1 ramu 5    ramu 9 9
milk s2 geeta 8   waiting 0
milk s3 ramu 4    ramu 9 9
round 1xr
show ramu
round 2
show ramu
```

`s3` has arrived but its receipt has not. The centre cannot know that, so it sends `s3` again, and the office must see that it is old.

## Understand The Problem

- A missing receipt has 2 possible reasons: the slip was lost, or the receipt was. The centre cannot tell them apart.
- So the centre sends too often rather than too rarely, and the office sorts out the repeats.
- The line needs no memory. All promises rest on the 2 disks.

> **Note:** A receipt says "it is safe on my disk", so it may only go out after the save.

## Coming Up With The Solution

### Example 1: a crash between 2 saves

Say the centre saves the total first and the waiting slip after it. Ramu brings 6 litres as `s1`. The total is saved, and the server dies. The clerk enters `s1` again, the centre finds it already seen and does nothing. The centre says 6, the office will say 0 for ever.

**Why this example?** Changing the order of the 2 saves only moves the mistake to another place.

### Brute force

Keep sets of slips in one program. That shows what the totals must be, but in life there is no common program: only 2 disks and a bad line.

### Optimal

At the centre, one save holds the mark of the slip, the new total and the longer waiting list (the outbox). A receipt takes the slip off the list. At the office, one save holds the mark (the inbox) and the new total. A known slip changes nothing, but still gets its receipt.

## Writing The Solution

Make one `Centre`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(w) per call for w waiting slips and the extra space is O(q).

Common mistake: Giving no receipt for a known slip. The centre then sends it for ever, because the first receipt was the one that got lost.

**Send until it is confirmed, count by id, and save each effect together with its note.**
