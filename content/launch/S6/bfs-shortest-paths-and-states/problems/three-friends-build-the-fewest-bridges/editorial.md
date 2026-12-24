## Problem

**Build the fewest bridges so that three islands are connected.**

```text
Input       Output
3 2 1 2 3   2
1 2 1
2 3 1
```

Friend 2 sits between the other two. Friends 1 and 3 each need one new bridge to reach island 2.

## Understand The Problem

- A link with `w = 0` costs nothing.
- A bridge used by two friends is paid once.
- Paths may go through other friends' islands.

> **Note:** A cheapest plan never needs a loop, so it is a tree that joins the three islands.

## Coming Up With The Solution

### Example 1: a shared trunk

Take links 1-2, 2-3, 2-4, all with `w = 1`, and friends on 1, 3 and 4. From island 2 each friend is 1 bridge away, so the sum is 3. From island 1 the sum is 0 + 2 + 2 = 4.

**Why this example?** It shows that the best meeting place can be an island where nobody lives.

### Brute force

Try each island as the meeting place and search again. That is 50000 searches, far too slow.

### Optimal

A tree that joins three islands has one place where the three arms meet. Its cost is the three arm costs added. So find the cost from each friend to every island, with a 0-1 search: a free link goes to the front of a deque and a paid one to the back. The smallest sum of the three is the answer. A shared part is never better counted twice, because moving the meeting island along it gives a smaller sum.

## Writing The Solution

Read the input, call `fewestBridges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-friends-build-the-fewest-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: adding the two cheapest paths from one friend. A middle island can be cheaper.

**Three points are joined through one meeting vertex.**
