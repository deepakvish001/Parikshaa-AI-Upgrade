## Problem

**For each bus, keep loading the heaviest parcel that still fits and report the count and the unused room.**

```text
Input       Output
10          2 10
parcel 40   2 0
parcel 25   0 20
parcel 10   2 70
parcel 30
parcel 25
bus 60
bus 55
bus 20
parcel 5
bus 100
```

With 40, 30, 25, 25 and 10 waiting, a boot of 60 takes 40 and then 10, leaving 10. A boot of 55 takes 30 and 25 exactly.

## Understand The Problem

- The stand keeps parcels between buses.
- The rule is fixed: it is not a search for the fullest possible boot.
- Weights may repeat.

> **Note:** One bus may take thousands of parcels, but then they are gone for every later bus.

## Coming Up With The Solution

### Example 1: two buses, five parcels

Waiting 2, 3, 3, 8, 9 and a bus of 14: take 9, room 5; take 3, room 2; take 2, room 0. That is three parcels. A bus of 7 now sees 3 and 8 and takes 3, leaving 4.

**Why this example?** It shows the search moving down as the room shrinks, and a second bus working with what is left.

### Brute force

Scan every waiting parcel to find the heaviest that fits, and repeat for every load. With 60000 parcels and many buses this is billions of steps.

### Optimal

A multiset keeps the weights sorted. The heaviest one up to `room` is the element just before `upper_bound(room)`. Take it, erase that one copy, reduce the room and search again. Each successful search removes a parcel forever, and each bus has only one failing search, so there are at most `q` of each. Total cost O(q log q). In Java use a TreeMap of counts and `floorKey`.

## Writing The Solution

Read the input, call `loadBuses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bus-boot-heaviest-parcel-that-run]]

The time complexity is O(q log q) in all and the extra space is O(q).

Common mistake: walking the set once from heavy to light and testing every parcel. The ones that are too heavy are visited again for every bus.

**Jump to the largest value that fits instead of stepping past the ones that do not.**
