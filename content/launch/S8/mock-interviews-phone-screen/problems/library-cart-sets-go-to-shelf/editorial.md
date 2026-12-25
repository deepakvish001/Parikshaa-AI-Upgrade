## Problem

**List the books left on the cart when every complete set on top is removed at once.**

```text
Input         Output
6 2           1
3 2           1
1 1 2 2 1 1
```

The two books of series 2 are a set of 2, so they leave. Then the two books of series 1 are on top again, the next 1 completes a set of 3, and they leave. The last book stays alone.

## Understand The Problem

- `need[s]` is the set size of series `s`, and it can differ between series.
- Only books on top can leave, and only when the whole set is together.
- A removal can bring two parts of one series next to each other.

> **Note:** A set leaves at once, so a group on the cart is always smaller than its set size.

## Coming Up With The Solution

### Example 1: a removal that joins two halves

Take set sizes 2 for both series and the books 2, 1, 1, 2. The cart is 2, then 2 1. The second 1 completes series 1 and leaves, so the top is 2 again. The last book completes series 2. The cart is empty.

**Why this example?** The two books of series 2 never arrive one after the other, yet they still form a set.

### Brute force

Keep the books in a list and, after each arrival, look at the top `need[s]` books. With a set size near 100000, one look costs up to 100000 steps, so the whole run costs billions.

### Optimal

Do not look again at what you already know. Store groups: a series and how many of its books sit together. A new book either raises the count of the top group or starts a new one. When the count reaches `need[s]`, pop the group, and the group below is the top with its old count ready.

## Writing The Solution

Read the input, call `leftOnCart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:library-cart-sets-go-to-shelf-run]]

The time complexity is O(n + m) and the extra space is O(n).

Common mistake: keeping only one counter for the last series. After a set leaves, the counter cannot tell how many equal books are below.

**When removals expose older items, keep their counts on a stack.**
