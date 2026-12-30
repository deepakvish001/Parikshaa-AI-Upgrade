## Problem

**Give each ride to one near driver at a time, and move on when that driver refuses or stays silent.**

```text
Input           Output
9               5 1 offered 2
100 10 60       6 2 offered 1
at 0 1 40 0     8 2 nobody
at 0 2 110 10   15 1 offered 1
at 0 3 0 90     16 1 late 2
ask 5 1 100 0   17 1 taken 1
ask 6 2 100 0
no 8 1 2
yes 16 2 1
yes 17 1 1
```

Driver 2 is nearest to ride 1 but stays silent, so at 15 the offer ends and driver 1 gets it. The yes at 16 comes from a driver who no longer has the offer.

## Understand The Problem

- An offer is a promise with an end: until then the driver is kept for this ride alone.
- A place is a fact with an age. A phone that is switched off sends nothing, not even that it is off.
- After a refusal the ride goes on to somebody new, never back.

> **Note:** A driver with a rider keeps sending places. They matter when the ride is over.

## Coming Up With The Solution

### Example 1: two rides that swap drivers

`wait` is 5, drivers 1 and 2 are near, and rides 1 and 2 are asked at 3. Ride 1 is with driver 1, ride 2 with driver 2, and nobody answers. At 8 both offers end, and only then come the searches: ride 1 takes driver 2, ride 2 takes driver 1.

**Why this example?** If ride 1 searched before ride 2's offer had ended, it would find nobody and be closed, although a driver was free in that same second.

### Brute force

Look at every driver for every search. With 5,000 drivers and 10,000 searches that is 50 million distances, most of them to other towns.

### Optimal

Keep the drivers in squares with side `reach` and move a driver when a place comes. A search opens nine squares. The open offer of a ride is one entry, `ride -> driver`: a yes or no counts only if it matches, and that alone makes late answers harmless. A list of offers by the second they were made tells `tick` what ends.

## Writing The Solution

Make one `Matcher`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(drivers in nine cells) per search and the extra space is O(D + R).

Common mistake: Marking a driver as engaged only after the yes. In a crowd the nearest auto then gets several offers at once, and all but one of the riders wait for nothing.

**Search by place, but decide by the one open offer.**
