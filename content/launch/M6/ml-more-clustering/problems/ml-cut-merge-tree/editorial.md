## Problem

**Stop a list of joins early, once by height and once by the number of groups, and name the group of every call.**

```text
Input      Output
2          0 1 2 1 0
5 2.50 3   0 1 2 1 0
3 1 1.00   0
0 4 2.50   0
5 2 4.00
7 6 6.00
1 0.00 1
```

Two joins are at most 2.5 high: 3 with 1, and 0 with 4. Call 0 opens group 0, call 1 opens group 1, call 2 opens group 2, and calls 3 and 4 fall into groups 1 and 0.

## Understand The Problem

- A join exactly at the line is kept.
- Ids from `n` on mean groups made earlier, so a join can take whole groups.
- The two answers do not depend on each other.

> **Note:** The tree is built once. After that any number of groups costs one short walk, which is why people like this kind of grouping.

## Coming Up With The Solution

### Example 1: four calls

Joins (1, 3) at 1, (0, 2) at 2, (4, 5) at 5. With `k` 2 the first two joins stay. Group 5 gives its name to 0 and 2, group 4 to 1 and 3. By first appearance the numbers are 0, 1, 0, 1.

**Why this example?** Group 5 was made later but holds call 0, so ids alone would give the wrong numbers.

### Brute force

Join real lists of calls and search them for each call. On a chain of 30,000 calls the lists are copied again and again: hundreds of millions of steps.

### Optimal

Heights never fall, so a cut keeps the first few joins: those up to the line, or `n - k`. Every group starts with its own id as name. From the last kept join back to the first, both parts take the name of the joined group. A part is always older than its group, so its name is final when it is used. One pass over the calls then gives the numbers.

## Writing The Solution

Read the input, call `cut_tree`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Walking from the first join to the last. The parts then get the name of a group that is renamed later.

**Names flow from the top of the tree down, so walk the joins backwards.**
