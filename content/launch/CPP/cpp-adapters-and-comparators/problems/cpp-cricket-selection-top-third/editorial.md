## Problem

**How do you keep the top third of a growing list, its lowest score and its sum?**

```text
Input   Output
4       10 10
1 10    30 30
1 30    30 30
1 20    30 70
1 40
```

For one, two and three scores `k` is 1, so the group is the largest score. The fourth score makes `k` 2, so 40 and 30 give a sum of 70.

## Understand The Problem

- `k` rounds up: 4 scores give a group of 2.
- The two academies never mix.

> **Note:** the sum can be 10000 times 1000000000, so it needs `long long`.

## Coming Up With The Solution

### Example 1: the border moves

Add 6: the group is {6}. Add 2: it is below 6, so it goes to the rest. Add 9: it beats 6, joins the group, and then the group is too big, so 6 moves to the rest. Add 8: it is below 9, but now `k` is 2, so the largest of the rest, 8, moves up.

**Why this example?** one score pushed an item down and another pulled one up.

### Brute force

Sort all scores after each new one and add the largest `k`. With 30000 scores this is far too slow.

### Optimal

Keep the top group in a min-heap, so its top is the cut, and everything else in a max-heap. A new score goes into the group if it beats the cut, otherwise into the rest. Then move tops across until the group has `(n + 2) / 3` items, changing the sum with each move. This keeps every item of the group at least as large as every item of the rest, at O(log n) per score.

## Writing The Solution

Make one `Selectors`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: pushing every new score to one side and fixing only the sizes; the two halves are then no longer in order.

**Two heaps keep a border: put on the right side first, then balance.**
