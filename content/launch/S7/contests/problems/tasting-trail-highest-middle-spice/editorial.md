## Problem

**Over all trails from counter 1 to counter n, find the largest lower middle value of the spice levels.**

```text
Input     Output
4 4       7
5 1 9 7
1 2
1 3
2 4
3 4
```

There are two trails. Their sorted spices are 1 5 7 and 5 7 9, so the middles are 5 and 7.

## Understand The Problem

- Lanes go only from a smaller number to a larger one, so number order is a safe order to work in.
- On a trail with an even count, the middle is the smaller of the two central values.
- `-1` means counter n cannot be reached.

> **Note:** The answer is always one of the spice levels.

## Coming Up With The Solution

### Example 1: a single question

A trail has spices 2, 8, 3, 9 and we ask about level 8. The marks are -1, +1, -1, +1, with total 0, so the middle is below 8. Indeed the sorted list 2 3 8 9 has middle 3. Now ask about level 3: the marks are -1, +1, +1, +1, total 2, so the middle is at least 3.

**Why this example?** It shows why a total of zero is not enough for the lower middle.

### Brute force

List every trail and sort its spices. The number of trails grows exponentially, so only tiny graphs are possible.

### Optimal

Ask a yes or no question: is there a trail whose middle is at least x? Mark each counter +1 if `s >= x` and -1 otherwise. The middle is at least x exactly when the total of the marks is positive. The largest total up to each counter is the best total of its earlier neighbours plus its mark, which is one pass over all lanes. If level x works then every lower level works, so binary search over the sorted levels.

## Writing The Solution

Read the input, call `bestMiddle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tasting-trail-highest-middle-s-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: keeping one best middle value per counter. Two trails into a counter cannot be compared by their middle alone, because the later counters change which one wins.

**A median question becomes a sum question once you fix the level.**
