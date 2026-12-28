## Problem

**Repair a program that joins the closest groups, so that every height is the mean over all pairs of stalls.**

```text
Input     Output
2         1.000000 2.500000 5.666667
4         9.000000
0 1 3 7
1 0 2 6
3 2 0 4
7 6 4 0
2
0 9
9 0
```

The first two heights are 1 and 2.5. The last must be the mean of 7, 6 and 4, which is 5.666667. The given program writes 5.25: it takes 6.5 for the pair and 4 for the single stall and halves their sum.

## Understand The Problem

- A height is the group distance at the moment of the join.
- With 3 stalls no unequal groups are ever mixed into a new row, so nothing shows.
- An early wrong distance can also change which groups join later.

> **Note:** The plain mean has a name of its own, weighted linkage, and some people want it. It is just not the distance this problem defines.

## Coming Up With The Solution

### Example 1: three stalls against one

Group {0, 1} is 10 from stall 3, and stall 2 is 4 from it. After joining, the three stalls have the times 10, 10 and 4 on average: 8. The plain mean of 10 and 4 is 7.

**Why this example?** The number 10 stands for two stalls and 4 for one, which is all that went wrong.

### Brute force

Go back to the table and add up all pairs of stalls for each pair of groups in each step. It is right, but it reads the whole table again for every join, although only one group has changed.

### Optimal

The sum over all pairs of the joined group is the sum of the two old ones. A mean times its size is a sum again, so the new row is `(size_i * row_i + size_j * row_j) / (size_i + size_j)`. Start with sizes of 1 and add them up after the row is made. All else in the program was right.

## Writing The Solution

Read the input, call `join_heights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: Growing the size before the row is made. The kept group then counts the new stalls twice.

**Means can be joined only when you remember how many values stand behind each.**
