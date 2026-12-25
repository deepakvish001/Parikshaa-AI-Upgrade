## Problem

**Print every element of the formula with its total number of atoms, in alphabetical order.**

```text
Input     Output
(NH4)2S   H 8
          N 2
          S 1
```

In `(NH4)2S` the group is doubled, which gives 2 atoms of N and 8 of H, and S adds 1.

## Understand The Problem

- A count belongs to the element just before it.
- A number after `)` belongs to the whole group.
- Groups can lie inside groups, so their numbers multiply.

> **Note:** The totals can be as large as 10^18, so use 64-bit integers, and BigInt in JavaScript.

## Coming Up With The Solution

### Example 1: a group inside a group

Take `(Mg(Cl3)2)4`. From the right, the last number 4 opens the outer group with multiplier 4. The next number 2 opens the inner group with 4 times 2, which is 8. `Cl3` then gives 24 atoms. After the inner bracket closes, `Mg` gives 4 atoms.

**Why this example?** It shows that an element is multiplied only by the groups around it, not by groups beside it.

### Brute force

Keep a table for each group, multiply it at `)` and add it to the outer one. In a deep formula with many names, the same entries are copied thousands of times.

### Optimal

Read from right to left, so that the number of a group is met before its contents. Keep a stack whose top is the product of all numbers around the current place. On `)` push the top times the number. On `(` pop. On an element add its count times the top to a table. At the end print the table in the order of the names. Each character is handled once.

## Writing The Solution

Read the input, call `atomCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-lab-formula-atom-count-run]]

The time complexity is O(L + u log u), L is the length and u the number of different elements and the extra space is O(L).

Common mistake: Reading only one digit, or multiplying all atoms seen so far instead of just the group.

**Carry the multiplier in a stack; never expand the formula.**
