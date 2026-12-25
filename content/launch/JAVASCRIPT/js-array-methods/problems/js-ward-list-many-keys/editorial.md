## Problem

**How do you return the patients in the order of several fields, ties kept, and leave the original array as it was?**

```text
Input                Output
3                    meena asha ravi
ravi eye 2 40        meena ravi asha
meena ent 9 9        ravi meena asha
asha eye 9 70
2
1 urgency desc
2 ward asc age asc
```

In sample 1 the first query looks only at urgency, so the two patients with 9 keep their arrival order. The second query looks at the ward first and uses age only inside one ward. The last line shows that the array was never touched.

## Understand The Problem

- `sort` rearranges the array it is called on, so it must run on a copy.
- Equal in every key means the comparator returns `0`, and a stable sort then keeps arrival order.

> **Note:** `desc` means flipping the result of one comparison, not reversing the finished array.

## Coming Up With The Solution

### Example 1: four tokens at a counter

Take tokens with (urgency, age): A (5, 20), B (7, 30), C (5, 60), D (7, 30), and the keys urgency `desc`, age `asc`. Urgency 7 goes first: B and D. Their ages are both 30, so the comparator returns `0` and B stays before D. Then A and C: urgency is equal, so age decides, 20 before 60. Answer B D A C.

**Why this example?** it shows a full tie, a tie broken by the second key, and a `desc` key together.

### Brute force

Insert the patients one by one, in arrival order, before the first patient that must come after the new one. It is right and keeps ties in order, but it costs O(n * n * k).

### Optimal

`patients.slice()` makes a new array holding the same objects. The comparator loops over the pairs. While the two values are equal it moves on. At the first difference it returns -1 or 1, turned around for `desc`. When the loop ends it returns `0`, and since `sort` in JavaScript is stable, those two keep their order.

## Writing The Solution

Read the input, call `sortBy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n * k) and the extra space is O(n).

Common mistake: sorting by each key and calling `reverse()` for `desc`. It also reverses the order of equal patients.

**Copy first, compare key by key, and let stability handle the full ties.**
