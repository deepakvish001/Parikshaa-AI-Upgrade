## Problem

**Count the search trees that hold the books 1 to n.**

```text
Input   Output
4       14
```

With 4 books, choose the top. Top 1 leaves 3 books on the right, which make 5 trees. Tops 2 and 3 leave sides of 1 and 2 books, 2 trees each. Top 4 makes 5. In all 14.

## Understand The Problem

- The top book splits the rest into smaller numbers on the left and larger ones on the right.
- Only the size of a side matters.

> **Note:** An empty side counts as one way, so multiplying still works.

## Coming Up With The Solution

### Example 1: three books

With 3 books, top 1 has 0 on the left and 2 on the right: 1 times 2 = 2. Top 2 has one on each side: 1 times 1 = 1. Top 3 again gives 2. The total is 5.

**Why this example?** It shows that the two sides are chosen independently, so their counts multiply.

### Brute force

The closed formula divides the middle binomial coefficient by n + 1. With exact integers it is correct, but the numbers have thousands of digits.

### Optimal

Let `ways[s]` be the number of trees on `s` books. `ways[0]` is 1. For each size, try every number `l` of books on the left; the right side has `s - 1 - l`. Add `ways[l] * ways[s - 1 - l]` and take the modulo each time. For n = 3000 this is about 4.5 million steps. Use 64-bit numbers for the product.

## Writing The Solution

Read the input, call `countShapes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-school-shelf-search-tr-run]]

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: counting the orders in which books are added, or recursing without saving results.

**Fix the root, and the two sides become smaller copies of the same question.**
