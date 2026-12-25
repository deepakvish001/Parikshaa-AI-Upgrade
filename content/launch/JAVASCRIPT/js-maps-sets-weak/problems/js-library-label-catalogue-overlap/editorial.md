## Problem

**How can a catalogue tag copies, remove them, and count overlaps quickly in both directions?**

```text
Input             Output
3 8               yes
gita gita atlas   yes
T 1 7             yes
T 2 7             no
T 2 9             1 1 2
T 1 7             1
C 7 9             2
S 1 2             0 1 1
W 2
C 7 9
```

Label 7 is on copies 1 and 2, label 9 on copy 2. So one copy has both, one only 7, and two have at least one. Withdrawing copy 2 removes it from both labels.

## Understand The Problem

- A copy is known by its object, never by its title.
- Every change must update both directions.
- `compare` needs only one count; the others come from sizes.

> **Note:** a label with no copies must behave like an empty set.

## Coming Up With The Solution

### Example 1: a small and a large label

Label 1 is on 5 copies and label 2 on one of them. Walk the set of label 2: one copy, and label 1 has it, so both is 1. Only 1 is 5 − 1 = 4, and either is 5 + 1 − 1 = 5.

**Why this example?** the work was one step, not five.

### Brute force

Keep a list of all (copy, label) pairs and filter it for each question. Right and short, but with 60000 commands each reading tens of thousands of pairs it takes billions of steps.

### Optimal

Keep `label -> Set of copies` and `copy -> Set of labels`. Tag and untag change both sets. Withdraw walks the labels of one copy and untags each; deleting from a Set while walking it is safe in JavaScript, the walk goes on. For an overlap walk the smaller set. Then `onlyA = |A| − both` and `either = |A| + |B| − both`.

## Writing The Solution

Make one `Catalogue`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) to tag, O(size of the smaller set) to compare and the extra space is O(n + tags).

Common mistake: walking whichever set was named first, which is fine on small tests and far too slow when a huge label comes first.

**Point both ways, change both together, and always walk the smaller set.**
