## Problem

**Change as few letters of c as possible, so that c becomes a merge of a and b that keeps both orders.**

```text
Input   Output
ab      1
cd
acxd
```

The stack acxd differs from acbd in one page only, and acbd is a merge of ab and cd.

## Understand The Problem

- Both piles must be used up completely.
- The order inside a pile never changes.
- A reprint changes one letter of the stack.

> **Note:** After `i + j` pages, only `i` and `j` matter. The mix used to get there does not.

## Coming Up With The Solution

### Example 1: two piles that start alike

Take piles ab and ac and the stack acab. Taking a from the first pile looks right, but then c cannot follow. Taking a and c from the second pile, then ab, needs no reprint.

**Why this example?** Both tops match the first page, so an early fixed choice can cost extra pages.

### Brute force

Try every order of taking pages. With 1000 pages in each pile the number of orders is astronomical.

### Optimal

Let `cost(i, j)` be the fewest reprints for the first `i + j` pages, using `i` from a and `j` from b. The last page came from a or from b. Take the cheaper one and add 1 if its letter differs from `c`. One row of the table is enough.

## Writing The Solution

Read the input, call `fewestReprints`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gathered-book-fewest-reprints-run]]

The time complexity is O(|a| · |b|) and the extra space is O(|b|).

Common mistake: taking from the first pile whenever it matches. Both choices must stay open.

**Merging two sequences is a walk on a grid of the two lengths.**
