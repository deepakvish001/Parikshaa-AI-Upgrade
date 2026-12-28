## Problem

**Turn each child's paper marks into one final score with the plan of the child's own class.**

```text
Input      Output
1          50.0000 12.5000
2 2 3 2    9.0000 24.0000
10 20 30
5 0 10
1 2 3
4 5 6
1 0
0.5 1
0 2
0 1
0 1
1 0
0.5 0.5
1 2
```

Class 0 counts both skills by half: child 0 gets half of 20 plus half of 80, which is 50. Class 1 has another plan, so the same steps use other numbers.

## Understand The Problem

- The first axis of all three arrays is the class.
- Papers disappear in step 1, skills in step 2.
- What remains is one number for each class and child.

> **Note:** Neural networks do this all the time: a batch of tables, each multiplied by its own table.

## Coming Up With The Solution

### Example 1: two classes, one child each

Both children have marks 10 and 20. Class A has weights 1 and 0, class B has 0 and 1, one skill each. The skill scores are 10 and 20. With values 1 and 3 the final scores are 10 and 60.

**Why this example?** The marks are equal, so every difference comes from using the right class's plan.

### Brute force

Loop over class, child, skill and paper. At the largest size that is 2 · 2000 · 2000 · 20 = 160 million small steps in Python, far too slow.

### Optimal

Write the letters: marks `bnd`, weights `bdk`, value `bk`. First `bnd,bdk->bnk` adds over the papers. Then `bnk,bk->bn` adds over the skills. The letter `b` is kept both times, so no class looks into another one.

## Writing The Solution

Read the input, call `final_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b * n * d * k) and the extra space is O(b * n * k).

Common mistake: Writing `bdn` for the marks. With as many children as papers no error appears, and the scores are wrong. Test with sizes that all differ.

**Name every axis, and keep the letter of the batch until the end.**
