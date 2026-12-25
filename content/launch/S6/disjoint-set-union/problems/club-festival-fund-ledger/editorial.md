## Problem

**Keep the money of each club through merges and print the result of every spend.**

```text
Input     Output
3 5       80
2 1 100   -1
2 2 50
1 1 2
3 2 70
3 1 100
```

Donations put 100 with student 1 and 50 with student 2. The merge makes one box of 150. A spend of 70 leaves 80. A spend of 100 does not fit, so the answer is -1.

## Understand The Problem

- A donation or a spend concerns the whole club of x.
- A merge adds the two boxes exactly once.
- A refused spend changes nothing.

> **Note:** With many donations of up to 1000000000 rupees the box needs a 64-bit integer.

## Coming Up With The Solution

### Example 1: three members, one box

Students 4, 5 and 6 get 10, 20 and 30 rupees. Merge 4 and 5, giving a box of 30. Merge 5 and 6, giving 60. Now student 4 spends 45, and the box holds 15, although student 4 received only 10.

**Why this example?** The spender is not the leader in every case, so the leader has to be found first.

### Brute force

Give each student a club label and keep money by label. On a merge, relabel all members by scanning every student, which is too slow for 100000 students.

### Optimal

Use a disjoint set union and one array of money indexed by leader. For each entry first find the leader of the student. A merge of two different leaders hangs one under the other and adds its money. A donation adds to the leader's box. A spend compares with the box, then either subtracts and prints what is left or prints -1.

## Writing The Solution

Read the input, call `fundLedger`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:club-festival-fund-ledger-run]]

The time complexity is O(n + q · α(n)) and the extra space is O(n).

Common mistake: adding the box again when the two students are already in the same club.

**Totals of a group live at its leader.**
