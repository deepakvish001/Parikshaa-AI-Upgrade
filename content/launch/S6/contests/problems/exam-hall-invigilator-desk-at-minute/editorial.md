## Problem

**List the desks where a walker who never stops can be after exactly `t` minutes.**

```text
Input     Output
5 3 1 3   2
1 2       2 4
2 3
3 4
```

Three minutes are an odd number, and desks 2 and 4 have an odd walk of length 1 and 3 from desk 1.

## Understand The Problem

- Every minute is one aisle; waiting is not allowed.
- `t` can be as large as `10^18`.
- A desk with no aisle keeps him only at minute 0.

> **Note:** Going along an aisle and back costs exactly 2 minutes.

## Coming Up With The Solution

### Example 1: a triangle with a tail

Desks 1, 2, 3 form a triangle and desk 4 hangs from desk 3. From desk 1, desk 4 has an even walk 1, 3, 4 of 2 minutes and an odd walk 1, 2, 3, 4 of 3 minutes. So desk 4 is possible at every minute from 2 on.

**Why this example?** It shows that an odd loop gives both kinds of walk, and that the shortest distance alone is not enough.

### Brute force

Keep the set of desks he can be at and move it one minute at a time. The set settles only after about 2n minutes, and each minute costs up to all aisles: billions of steps.

### Optimal

If desk v has a walk of k minutes, it also has walks of k + 2, k + 4 and so on, by going along an aisle and back. So we need the shortest even walk and the shortest odd walk to each desk. A breadth-first search on states (desk, parity) finds both: every aisle leads from one parity to the other. Then desk v is possible if the walk with the parity of t exists and is at most t. One special case: if desk s has no aisle and t is above 0, nothing is possible.

## Writing The Solution

Read the input, call `possibleDesks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exam-hall-invigilator-desk-at-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: colouring desks by one distance only. An odd loop makes a desk reachable at both even and odd minutes.

**With exact step counts, search on (node, parity).**
