## Problem

**Separate room n from room 1 with the smallest total pay, and then the fewest doors.**

```text
Input   Output
4 4     5 1
1 2 5
2 3 2
2 3 3
3 4 9
```

The door between 1 and 2 costs 5 and so do the two doors between 2 and 3 together. The first choice has one door, so the answer is 5 1.

## Understand The Problem

- A door works both ways.
- Pay comes first; the number of doors only breaks ties.
- Already separated rooms need nothing.

> **Note:** The scaled capacities need 64 bits.

## Coming Up With The Solution

### Example 1: the cheapest cut with few doors lies in the middle

Take gate to hall with two doors of 2, hall to store with one door of 4, and store to costume room with two doors of 2. All three places cost 4. The middle one uses a single door, so the answer is 4 1.

**Why this example?** The flow code naturally finds a cut near one end, and both ends use two doors here.

### Brute force

Try every set of rooms on the gate side and count the doors that leave it. With 200 rooms this is impossible.

### Optimal

The cheapest lock-up is a minimum cut, with each door usable both ways. To prefer fewer doors, give each door the capacity c * (m + 1) + 1. A set of locked doors then costs pay * (m + 1) + count. The count is at most m, smaller than one unit of pay, so pay is compared first and the count only between equal pays. One maximum flow gives both: divide by m + 1.

## Writing The Solution

Read the input, call `cheapestLock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-doors-at-least-guard-wa-run]]

The time complexity is O(max flow) and the extra space is O(n + m).

Common mistake: taking whichever cut the flow leaves behind and counting its doors.

**To break ties inside a cut, put the second goal into the low digits of the capacity.**
