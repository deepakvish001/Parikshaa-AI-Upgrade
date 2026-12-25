## Problem

**How do you list the owners of old things by class, then days, then names backwards?**

```text
Input       Output
4 3         asha meena ravi
ravi 7 5
asha 6 4
meena 7 9
kabir 8 1
```

With a limit of 3, Kabir with 1 day is dropped. Asha is in class 6, so she is first. Meena and Ravi share class 7, and Meena has waited longer.

## Understand The Problem

- The class arrives as text, and text order puts `"10"` before `"9"`.
- Only the last rule runs backwards, so `reverse=True` on the whole sort is wrong.

> **Note:** a name cannot be negated the way a number can.

## Coming Up With The Solution

### Example 1: two records that tie on class and days

Take `(anu, "9", 4)`, `(dev, "10", 4)` and `(veer, "9", 4)` with limit 0. Sorting by name backwards gives veer, dev, anu. Then we sort by `(int(cls), -days)`: veer and anu have the key `(9, -4)`, dev has `(10, -4)`. Because the sort is stable, veer stays before anu. The result is veer, anu, dev.

**Why this example?** it shows both the stable second pass and the number order of classes.

### Brute force

Insert each record into a list at the place found by comparing the three rules by hand. It is `O(n * n)`, millions of comparisons for 3000 records.

### Optimal

First `filter` keeps records with `days >= limit`. Then `sorted` by name with `reverse=True` settles the weakest rule. A second `sorted` with `key=lambda r: (int(r[1]), -r[2])` settles the two stronger rules. A stable sort keeps equal keys in the order they had, so the backward names survive. The cost is `O(n log n)`.

## Writing The Solution

Read the input, call `notice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: leaving the class as text, which works for classes 1 to 9 and breaks the moment class 10 appears.

**Sort by the weakest rule first and the strongest last.**
