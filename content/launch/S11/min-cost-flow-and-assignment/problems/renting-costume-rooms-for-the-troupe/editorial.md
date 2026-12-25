## Problem

**Choose rooms to rent and give every actor one of them, at the smallest total of rent and fare.**

```text
Input    Output
3 3      14
5 5 20
2 2 3
1 9 4
2 8 4
9 1 4
```

Rooms 1 and 2 give four places for three actors. Their rent is 10 and the best fares add 4, so 14.

## Understand The Problem

- The rent of a room is paid once, whether one actor uses it or six.
- The space of a room limits how many actors it takes.
- If all spaces together are less than n, print -1.

> **Note:** A flow edge charges for every unit it carries. A one-time rent does not fit on an edge.

## Coming Up With The Solution

### Example 1: two rents, three actors

Room 1 costs 30 to rent with space 6 and fare 0. Room 2 is free with space 3 and fare 9. Renting both and using only room 2 costs 27. Using room 1 costs 30. Spreading rent per place would call room 1 cheap, 5 per actor, but three actors must still pay the full 30.

**Why this example?** The share of rent per actor depends on how many actors come, which is not known in advance.

### Brute force

Try every room for every actor and add the rents of the used rooms. With 24 actors that is hopeless.

### Optimal

There are at most 256 sets of rooms. For one set the rent is a constant. Write cap[j] copies of each chosen room as columns, the actors as rows and the fares as costs. The cheapest assignment adds the best fares. Skip sets with too few places, and take the smallest rent plus fares. A rented room that stays empty only costs more, so it never wins wrongly.

## Writing The Solution

Read the input, call `cheapestRooms`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:renting-costume-rooms-for-the-run]]

The time complexity is O(2^m · n² · S), S the number of places and the extra space is O(n · S).

Common mistake: opening everything, placing by fare and paying only for the rooms that got used.

**Enumerate the one-time costs, and let the assignment handle the per-actor costs.**
