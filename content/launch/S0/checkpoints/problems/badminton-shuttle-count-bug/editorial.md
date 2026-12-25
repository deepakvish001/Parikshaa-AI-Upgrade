## Problem

**Fix a program that counts the shuttles of a badminton club wrongly.**

```text
Input    Output
3 12 5   Shuttles: 41
```

There are 3 tubes with 12 shuttles each, which is 36. With 5 loose shuttles the total is 41.

## Understand The Problem

- The first number is how many full tubes there are.
- The second is how many shuttles one tube holds.
- The third is how many loose shuttles are lying outside.

> **Note:** The program runs without any error message, so you must compare the answer with your own.

## Coming Up With The Solution

### Example 1: a small kit bag

Say the input is `2 5 1`. Two tubes of five shuttles make 10, and one loose shuttle makes 11. The buggy program adds 2, 5 and 1 and prints 8. The two answers differ, so there is a bug in the sum.

**Why this example?** The numbers are small enough to count on your fingers, so the wrong answer is easy to spot.

### Brute force

Start with the loose shuttles and add the size of a tube once for each tube. With at most 40 tubes it is quick, and it is a good way to check the formula.

### Optimal

Equal groups mean multiplication. The tubes hold `tubes * each` shuttles together. Then add the loose ones: `tubes * each + loose`. Only the first plus sign in the starter is wrong, so change that one sign and keep the printing as it is. Multiplication is done before addition, so brackets are not needed.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:badminton-shuttle-count-bug-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: changing both plus signs to multiplication. The loose shuttles are not a group, so they are only added.

**A program that runs can still be wrong: check it by hand.**
