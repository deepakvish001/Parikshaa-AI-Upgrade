## Problem

**How do you write your own rule type, chain rules and keep the leader of each stage?**

```text
Input       Output
2 4         1
+c -m +k    2
1 50 10 3   3
2 40 5 2    4
1 50 8 1
1 50 8 4
```

Act 3 beats act 1 on minutes because cheer is equal. Act 4 beats act 3 on crew because the first two rules give 0. Act 2 is alone on stage 2.

## Understand The Problem

- The rules are used in order; a later one matters only when all earlier ones give 0.
- Each stage has its own leader, and equal acts keep the earlier one.

> **Note:** the scores go from -2000000000 to 2000000000, so their difference does not fit in an `int`.

## Coming Up With The Solution

### Example 1: three rules on two acts

Rules `+c -m +k`. Act A is (7, 4, 1), act B is (7, 4, 5). Cheer gives 0, minutes gives 0, crew says B is ahead, so `rank(B, A)` is negative and B takes the lead.

**Why this example?** the answer came from the third rule only.

### Brute force

Store every act of a stage and sort the list with the judge after each act. It is correct, but with 40000 acts on one stage it compares about 800 million times.

### Optimal

`Judge` has one abstract method, so `(a, b) -> ...` is a `Judge`. `higher` returns a lambda that uses `Integer.compare` with the arguments swapped. `flipped` returns `(a, b) -> rank(b, a)`. `thenBy` calls `rank` first and `next.rank` only for 0. The stage keeps one `best` act and replaces it when the new act ranks before it, which is enough because acts are never removed.

## Writing The Solution

Make one `Judge`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(m + q).

Common mistake: `return key(b) - key(a)`, which changes sign by overflow for far apart scores.

**One abstract method makes an interface a lambda type; default methods let rules grow.**
