## Problem

**How do you return the names of students in an order made of three rules, without touching the register?**

```text
Input        Output
3            ravi asha meena
ravi 95 5    ravi
asha 80 0
meena 80 2
```

Ravi leads with 95 marks. Asha and Meena are level on 80, so the late count decides and Asha with 0 comes before Meena with 2. The second line shows that the register still starts with Ravi.

## Understand The Problem

- Each student is one tuple, so `s[0]` is the name, `s[1]` the marks and `s[2]` the late count.
- The second output line catches a solution that reorders the register itself.

> **Note:** the three rules have a strict order of importance, and the key must list them in that order.

## Coming Up With The Solution

### Example 1: a full tie on two rules

Take `(dev, 50, 1)`, `(anu, 50, 1)` and `(kim, 60, 7)`. Their keys are `(-50, 1, "dev")`, `(-50, 1, "anu")` and `(-60, 7, "kim")`. The smallest key is Kim's because `-60` is smaller than `-50`, so Kim is first even with many late entries. Anu and Dev agree on the first two parts, so the names decide: Anu, then Dev.

**Why this example?** it shows that a later rule is looked at only when all earlier ones tie.

### Brute force

Scan the remaining students, keep the best by the three rules, remove that one and repeat. It is correct, but with 2000 students it does about two million comparisons written by hand, and each rule is easy to get wrong.

### Optimal

`sorted` calls the `key` lambda once for every record and orders the records by the values it returns. Tuples compare item by item, so one tuple expresses all three rules. A minus sign turns ascending order into descending order for a number. Finally a list comprehension keeps only the names. The cost is `O(n log n)`.

## Writing The Solution

Read the input, call `merit_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: calling `students.sort(...)`, which changes the list the caller still owns, or using `reverse=True`, which also reverses the late count and the names.

**Write the key as a tuple in the order of importance, and negate the numbers that must go down.**
