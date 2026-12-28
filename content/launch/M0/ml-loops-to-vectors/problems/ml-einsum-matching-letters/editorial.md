## Problem

**Work out three bills of the fair: one number, one table, and one number for each stall.**

```text
Input      Output
1          70.0
3 2 2 3    10.0 60.0
10 20 5    20.0 120.0
3 1 4      5.0 30.0
1 6        50.0 65.0
10 20 5
8 0 12.5
1 2 0
5 3 2
```

Item by item 30 + 20 + 20 gives 70. The pack table keeps every pair, and each stall adds only its own row: 50 and 65.

## Understand The Problem

- The first bill is called a **dot product**: multiply partners, add all.
- The second is an **outer product**: everyone meets everyone, nothing is added.
- The third is a dot product for each row.

> **Note:** Letters are only names. `"a,a->"` means the same as `"i,i->"`.

## Coming Up With The Solution

### Example 1: the same two lists, two rules

Take [1, 2] and [3, 4]. With one shared letter and nothing kept: 1·3 + 2·4 = 11. With two letters, both kept: the table 3, 4 and 6, 8. With two letters and nothing kept, the whole table is added: 21, which is no useful bill here.

**Why this example?** It shows that the letters alone change the answer; the numbers stay the same.

### Brute force

One loop for each letter, with a multiplication inside. It is right and it is exactly what the letters describe, only slower in Python.

### Optimal

Name the axes. Same place, same letter: `"i,i->"`. Two different axes, two letters, both kept: `"i,j->ij"`. Two tables box by box, keep the rows: `"ij,ij->i"`.

## Writing The Solution

Read the input, call `fair_bills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * k + r * c) and the extra space is O(n * k).

Common mistake: Keeping the wrong letter in the third bill. That adds over the stalls and gives money for each item, and with a square table no error warns you.

**Read the arrow aloud: what I keep stays, what I drop is added.**
