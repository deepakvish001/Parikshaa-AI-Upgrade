## Problem

**Add up the costs of the k people hired by the two-ends rule.**

```text
Input              Output
8 4 2              17
9 7 8 5 6 2 10 4
```

The front group starts as 9 and 7, the back group as 10 and 4. The 4 is hired, then 2 comes into sight and is hired, then 6 and 5.

## Understand The Problem

- A hired person leaves, so both groups are counted in the current line.
- With few people left the two groups cover everyone, and nobody is counted twice.
- The total can reach `10^11`.

> **Note:** Ties are decided by place in the line, not by which group you looked at first.

## Coming Up With The Solution

### Example 1: a short line with one helper seen at each end

Take costs 6, 2, 9, 9, 1, 5 with `c = 2` and `k = 3`. In sight are 6, 2 and 1, 5: hire 1. Now 9 comes into sight at the back, so 6, 2 and 9, 5: hire 2. The front takes the next 9, so 6, 9 and 9, 5: hire 5. Total 8.

**Why this example?** It shows both sides being refilled and the two pointers meeting.

### Brute force

Each round, scan the two ends of the line, take the cheapest and delete it. With 10^5 rounds and up to 10^5 people in sight, that is about 10^10 looks.

### Optimal

A round removes one person and reveals at most one. So keep a min-heap of `(cost, place)` for each end. A pointer `left` marks the next person for the front heap and `right` for the back heap. Fill each heap to size `c` while `left <= right`, so no person enters twice. Hire from the heap whose top is smaller; every place in the front heap is earlier than every place in the back heap, so equal costs go to the front.

## Writing The Solution

Read the input, call `hireCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-shop-hire-helpers-both-run]]

The time complexity is O((c + k) log c) and the extra space is O(c).

Common mistake: forgetting the `left <= right` check, which puts one person into both heaps and hires them twice.

**When a group changes by one element at a time and you need its smallest, use a heap.**
