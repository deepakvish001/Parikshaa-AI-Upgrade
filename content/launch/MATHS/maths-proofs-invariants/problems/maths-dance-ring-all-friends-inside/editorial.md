## Problem

**Find a ring of friends that contains every friend of at least one of its members.**

```text
Input   Output
5 6     3
1 2     3 4 5
2 3
3 1
3 4
4 5
5 3
```

The chain 1, 2, 3, 4, 5 cannot grow, because 5 knows only 4 and 3. Closing at 3 gives the ring 3, 4, 5, which holds both friends of 5.

## Understand The Problem

- Each line of the input is one friendship, and it works both ways.
- The ring needs one member whose whole friend list is inside it.
- Many rings can be right; any one is accepted.

> **Note:** Because everyone has 2 friends or more, such a ring always exists, so there is no impossible case.

## Coming Up With The Solution

### Example 1: a square with one diagonal

Take 4 people with the pairs 1-2, 2-3, 3-4, 4-1 and 1-3. Start at 1, then go to 2, 3 and 4. Person 4 knows 3 and 1, and both are in the chain. The earliest is 1, so the ring is 1, 2, 3, 4 and person 4 is satisfied.

**Why this example?** The diagonal offers a short ring, 1, 2, 3, in which person 1 and person 3 still have the outside friend 4.

### Brute force

Try every chain without repeats and test each closed one. The number of chains grows like a factorial, so it works only for very few people.

### Optimal

Ask which person can be sure of having all friends in the ring. Take a chain that cannot grow. Its last person has no friend outside it, or the chain would grow. That person has at least 2 friends, so the earliest of them is at least 2 places back. Cut the chain there and close it: the ring has 3 or more people and all friends of the last one. Grow the chain with one pointer into every friend list, so each list is read once.

## Writing The Solution

Read the input, call `danceRing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-dance-ring-all-friends-i-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: closing the ring at the first earlier friend you meet, before the chain has stopped growing.

**Look at the end of a path that cannot grow; all its neighbours are on the path.**
