## Problem

**For each pair of offices, say whether `v` lies in the area of `u`.**

```text
Input     Output
5 3       YES
1 1 2 2   NO
2 5       NO
5 2
4 3
```

Office 5 reports to office 2, so the first answer is `YES`. Office 2 sits above office 5, and office 3 is in a different branch from office 4, so both are `NO`.

## Understand The Problem

- The second input line gives one parent for each office from 2 to `n`.
- The area of `u` includes `u` itself.
- Numbers are random, so you cannot trust their order.

> **Note:** There are up to 200000 questions, so the work for one question must not depend on the size of the tree.

## Coming Up With The Solution

### Example 1: a small circle with two branches

Let offices 2 and 3 report to 1, and office 4 report to 2. Enter 1 and give it 1. Say the walk goes to 2 next: it gets 2, and 4 gets 3. Then 3 gets 4. The range of office 2 is 2 to 3. Office 4 has entry 3, which is inside. Office 3 has entry 4, which is outside.

**Why this example?** It has a branch that the walk enters later, which shows why you need both ends of the range.

### Brute force

Start at `v` and follow parents until you meet `u` or run out. In a chain of 100000 offices one question can take 100000 steps, and many questions together take billions.

### Optimal

A depth first walk enters an office, visits everything under it, and only then leaves. So the entry numbers given in between are exactly its area. Keep `enter` and `leave` for each office. Office `v` is inside `u` when `enter[u] <= enter[v]` and `enter[v] <= leave[u]`. Use your own stack, because a chain makes recursion very deep. To leave an office, push its negative number before its children.

## Writing The Solution

Read the input, call `officeInside`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-post-office-is-it-unde-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: checking only `enter[u] <= enter[v]`. A branch visited later also has larger numbers.

**A subtree is one unbroken block of entry numbers.**
