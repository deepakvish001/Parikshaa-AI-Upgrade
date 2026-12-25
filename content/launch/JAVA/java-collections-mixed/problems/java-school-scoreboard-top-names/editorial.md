## Problem

**Which two collections answer both "my score" and "who is best" quickly?**

```text
Input         Output
6             asha ravi
add ravi 10   asha ravi
add asha 10   ravi
top 2
add ravi 5
last
top 1
```

`asha` and `ravi` tie at 10, so the alphabet decides. After `ravi` gets 5 more, the old answer is still `asha ravi`, while a new `top 1` says `ravi`.

## Understand The Problem

- A score can go up, go down or stay the same.
- A list already handed out is a record of that moment.

> **Note:** The two collections must never disagree.

## Coming Up With The Solution

### Example 1: overtaking

Add `om` with 7 and `uma` with 3; the ranking is om, uma. Now give `uma` 6 more. First take `uma` out of the sorted set, while her score is still 3. Then store 9, then put her back. The ranking is uma, om.

**Why this example?** the pupil changes place, so the order of the three steps matters.

### Brute force

Keep only the map, and for every `top` copy all names and sort them. With 30000 pupils and 30000 requests this is billions of comparisons.

### Optimal

A `HashMap` gives the score of a name. A `TreeSet` keeps names in rank order: higher score first, then alphabet. Each change is remove, update the map, add, all in O(log n). `top` walks only the first `k` names and copies them into a new list, so later changes cannot touch it.

## Writing The Solution

Make one `Board`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: changing the map while the name is still inside the sorted set, whose comparator reads the map.

**Take it out, change it, put it back.**
