## Problem

**Book train, rooms and cabs as one trip, and leave nothing behind when one of them is refused.**

```text
Input          Output
5              train 101 for 5
stock 10 3 4   room 201 for 3
trip a 5       cab 301
trip a 3       cab 302
free           trip-1
trip a 6       train 102 for 3
               room no
               train 102 back
               no-room
               5 0 2
               train no
               no-train
```

The first trip gets everything. The second gets a ticket and no room, so the ticket goes back. The third finds too few seats.

## Understand The Problem

- The three systems know nothing of each other and nothing of a trip.
- One step of the trip may take several things: each cab is a booking of its own.
- Giving back is needed twice, after a refusal and in `cancel`.

> **Note:** Such steps back are called compensation: each system has finished its work, so a new call must reverse it.

## Coming Up With The Solution

### Example 1: six people and only one cab

The train gives ticket 101, the hotel key 201 for 3 rooms, the first cab is 301. The second is refused. The list holds train, room, cab. From the end: cab 301, room 201 and train 101 go back.

**Why this example?** The refusal comes in the middle of a step, where a way back for whole steps loses the first cab.

### Brute force

Write an `if` after each call, with the lines to give back all that came before. The lines repeat, the cabs need a loop inside, and `cancel` repeats it all.

### Optimal

Give each trip a list. After every success add a small function that returns exactly that ticket, key or cab. A refusal runs the list from the end. A booked trip keeps it under its number, and `cancel` takes it out and runs it. Taking it out also makes a second cancel harmless. A fourth system is one more call and one more line.

```text
  desk a, desk b: TravelDesk          each has its own trips
        book(people), cancel(trip)
        |
        |   trips: number --> [ step back, step back, ... ]
        |                       first taken ... last taken
        +---------------+-----------------+
        v               v                 v
      Trains          Hotel             Cabs       (shared)
      book            reserve           send       takes
      cancel          release           callOff    gives back
```

## Writing The Solution

Make one `TravelDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) for a trip with c cabs and the extra space is O(c) for each trip.

Common mistake: Writing the way back only when a whole step is done. The cabs sent before the refused one are then lost, and nobody notices until the cabs run out.

**Note how to give a thing back at the moment you get it.**
