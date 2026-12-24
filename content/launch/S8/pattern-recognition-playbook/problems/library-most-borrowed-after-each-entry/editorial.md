## Problem

**After every entry, name the book with the most copies out.**

```text
Input   Output
5       7 3 7 3 7
+ 7
+ 3
+ 7
- 7
- 3
```

Book 7 leads alone, then 3 ties it and wins by its smaller number. The second `+ 7` puts 7 ahead. Its return ties again, and returning 3 leaves only 7.

## Understand The Problem

- A count is per book, and a return only lowers its own count.
- Ties go to the smallest number.
- With nothing out the answer is 0, not an old book.

> **Note:** A heap cannot easily change a pair that is already inside it. So we add a new pair and ignore the old one later.

## Coming Up With The Solution

### Example 1: the leader is returned

Take `+ 4`, `+ 4`, `+ 9`, `- 4`, `- 4`. The screen shows 4, 4, 4. After the first return both books have 1, so it stays 4. After the second return 4 has nothing and 9 leads.

**Why this example?** It shows that the top of the heap can be a pair that is no longer true.

### Brute force

After every entry, look through all books for the largest count. With 50000 different books this is about 1.25 billion looks.

### Optimal

Keep a table of counts. After each change push the pair (new count, book) into a max-heap that prefers a larger count and then a smaller number. Before reading the top, compare its count with the table. If they differ, or the count is 0, pop it. Each pushed pair is popped at most once, so the total cost is small.

## Writing The Solution

Read the input, call `topBooks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:library-most-borrowed-after-ea-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: keeping one champion variable that changes only on borrowing. A return of the champion can hand the lead to another book.

**When values change and only the maximum is asked, push new copies and delete stale ones late.**
