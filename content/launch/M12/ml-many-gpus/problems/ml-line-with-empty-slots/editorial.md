## Problem

**Find when a line of sheds finishes the forward and backward work of all parcels, and what part of the shed time was empty.**

```text
Input   Output
1       18.000000 0.472222
2 2
2 1
1 0
1 2
1 1
1 0
```

The last forward job ends at 10 and the last backward job at 18; the two sheds work 19 of their 36 seconds, so 17/36 is idle.

## Understand The Problem

- A job waits for two things: its parcel and its shed.
- The setup time is paid for every parcel, in both directions.
- Idle time counts from 0 to `T` for every shed, also before its first job and after its last.

> **Note:** The way back never meets forward work that is still going on. The last shed ends its forward jobs after all the others.

## Coming Up With The Solution

### Example 1: a two-shed line with a slow parcel

One shed gets parcels at 0, 1 and 9 with work 5, 2 and 3. The running sum of the work is 5, 7, 10. Arrival minus earlier work is 0, −4, 2, and its running maximum is 0, 0, 2. The sum of the two is 5, 7, 12: the third parcel starts at 9, after a wait of 2.

**Why this example?** The second parcel waits for the shed, the third makes the shed wait. Both cases come out of the same line.

### Brute force

Go through the parcels one by one and through the sheds inside. With 300 sheds and 50,000 parcels that is 30 million steps of plain Python, too slow.

### Optimal

Turn the loops round. For one shed, unroll finish = max(arrival, finish before) + work. It is the largest sum of an arrival and all work from that parcel on. The running sum of the work comes out of the maximum, and a running maximum does the rest. Pass the row of finish times, plus the belt, to the next shed. Then start all parcels at the end of the last forward job and go back.

## Writing The Solution

Read the input, call `line_day`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S * m) and the extra space is O(m).

Common mistake: Using "sum of stages plus (m − 1) times the slowest stage". That is right only when all parcels are equal.

**A line is empty at both ends of the day; more parcels fill it, until the setup time eats the gain.**
