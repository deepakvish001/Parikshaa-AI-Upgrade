## Problem

**Keep the total delay of each tracked train and show the three latest whenever asked.**

```text
Input            Output
10               12301 12015 12952
delay 12015 10   12015 12301 12952
delay 12301 25   12301 12952 12627
delay 12952 10
board
delay 12015 20
delay 12627 5
board
arrive 12015
board
arrive 999
```

12301 is 25 minutes late, 12015 and 12952 are 10, so the board reads 12301, 12015, 12952. After 20 more minutes 12015 moves to the front.

## Understand The Problem

- Delays add up until the train arrives.
- The order is by delay from large to small, then by train number from small to large.
- A board only reads; it removes nothing.

> **Note:** Storing the delay with a minus sign lets one increasing order serve both rules.

## Coming Up With The Solution

### Example 1: four trains and one overtake

Delays: train 5 gets 8, train 2 gets 8, train 9 gets 3. The board reads 2, 5, 9. Give train 9 ten more: it has 13 and leads, so 9, 2, 5.

**Why this example?** It has a tie and a train that jumps from last to first.

### Brute force

Keep a map only, and sort all tracked trains for every board. With 100000 trains and many boards this is billions of steps.

### Optimal

The map answers how late one train is. An ordered set of pairs `(-delay, train)` answers who is latest. To change a train, look up its old delay, erase that exact pair, then insert the new one. An arrival erases from both. The board walks the first three elements of the set, which is a constant number of steps. Each message costs O(log n).

## Writing The Solution

Read the input, call `lateBoard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-most-delayed-trains-boar-run]]

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: updating the map and only inserting into the set. The old pair stays and the train appears twice.

**When a key changes, take it out of the ordered set and put it back.**
