## Problem

**Choose the order of the books that makes the total binding time smallest.**

```text
Input   Output
2       13
10 8
0 5
1 0
```

Book 1 first costs 10, and its template cuts book 2 to 3 minutes. The other order costs 8 + 9 = 17.

## Understand The Problem

- `take[i]` is the time of book `i` with no help.
- `save[j][i]` is what the template of book `j` saves on book `i`.
- Only one template, the best one so far, counts for each book.

> **Note:** All old templates stay, so what is available depends only on the set of bound books.

## Coming Up With The Solution

### Example 1: one helpful first book

Take 3 books of 12 minutes each. The template of book 2 saves 9 on book 1 and 8 on book 3. Start with book 2: 12 minutes, then book 1 in 3 and book 3 in 4. The total is 19, against 36 with no help.

**Why this example?** Both later books use the same first template, which a route from book to book cannot express.

### Brute force

Try every order of the books. Fifteen books have about 1.3 trillion orders.

### Optimal

Let `dp[mask]` be the least time to bind exactly the books in `mask`. To add book `i`, find the largest `save[j][i]` with `j` in `mask`, or 0 for an empty set. Then improve `dp[mask | 1 << i]` with `dp[mask] + take[i]` minus that saving. The answer is the value of the full set.

## Writing The Solution

Read the input, call `fastestBinding`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bookbinder-reuse-best-jig-run]]

The time complexity is O(2^n · n^2) and the extra space is O(2^n).

Common mistake: keeping "last book" in the state and using only its template. That solves a different problem and gives a larger time.

**Ask what the next cost really depends on; here it is the set alone.**
