## Problem

**Count the pairs of classes that choose each other by their shortest corridor.**

```text
Input   Output
4 4     1
1 2 3
2 3 5
3 4 6
4 1 8
```

Room 1 has lengths 3 and 8, so it chooses 2. Room 2 has 3 and 5, so it chooses 1. Room 3 chooses 2 and room 4 chooses 3. Only the pair 1 and 2 is mutual.

## Understand The Problem

- Each class chooses one neighbour, by the shortest corridor.
- Equal lengths go to the smaller room number.
- A pair counts only when the choice goes both ways, and it counts once.

> **Note:** A corridor with a length is a weighted edge. You store the length together with the neighbour.

## Coming Up With The Solution

### Example 1: a short path with a tie

Take corridors 1-2 of length 7, 2-3 of length 4 and 3-4 of length 4. Room 1 chooses 2. Room 2 chooses 3. Room 3 has two corridors of length 4, so it chooses 2, the smaller number. Room 4 chooses 3. Only rooms 2 and 3 are partners.

**Why this example?** The tie at room 3 changes the answer.

### Brute force

For each room, read all corridors to find its shortest one. With 100000 rooms and 40000 corridors this is about 4 * 10^9 steps.

### Optimal

Keep one best offer per room. When you read a corridor, offer its length and the other room to both of its ends. Compare length first, then room number. At the end, check for each room `u` whether the chosen room chose `u`. Count only when the chosen number is larger than `u`.

## Writing The Solution

Read the input, call `mutualPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:the-nearest-room-that-agrees-run]]

The time complexity is O(n + m) and the extra space is O(n).

Common mistake: keeping the first corridor on a tie, or counting every pair twice.

**Compare pairs (weight, neighbour) to handle the tie in one step.**
