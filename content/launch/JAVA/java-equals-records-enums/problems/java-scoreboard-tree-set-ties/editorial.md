## Problem

**How do you order scores so that the TreeSet keeps every player and shows who is where?**

```text
Input           Output
4               1 virat
1 virat 40 30   2 rohit
1 rohit 40 30   virat
3 rohit         false -1
4 a 5 5 b 5 5
```

Two players share 40 runs from 30 balls. The names break the tie, so both stay and `rohit` leads. In the second sample the new score of `jay` replaces the old one.

## Understand The Problem

- The order is runs downwards, then balls upwards, then name.
- A player appears once, however often a score is put.

> **Note:** a TreeSet never calls `equals` to decide whether something is already there.

## Coming Up With The Solution

### Example 1: a vanishing batter

Let `compareTo` look only at runs and balls. Put `dev` with 12 runs from 9 balls, then `eva` with the same. The set compares, gets `0`, and decides `eva` is already there. The size stays 1. Add the name as the third step and the two are ordered, `dev` first.

**Why this example?** no error appears, only a player is missing.

### Brute force

Keep the players in a map and sort them for every question. Correct, but with tens of thousands of players each question sorts them all.

### Optimal

A record gives `equals` on all three parts, so `compareTo` must also use all three. Keep a `TreeSet<Score>` for the order and a `HashMap` from name to the current score. To update, remove the old object from the set, then add the new one. `first()` gives the leader and `higher(score)` gives the next one below.

## Writing The Solution

Make one `Board`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: ending `compareTo` with `return 0` when runs and balls match, which drops players.

**Let `compareTo` agree with `equals`, or a sorted set will lose things.**
