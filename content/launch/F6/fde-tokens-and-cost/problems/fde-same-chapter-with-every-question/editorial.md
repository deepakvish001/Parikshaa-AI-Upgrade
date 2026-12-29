## Problem

**Find the order of the prompt's parts that would have cost least on the real log of calls.**

```text
Input
1
{"parts": ["date", "rules", "chapter"], "ttl": 300, "least": 0, "price": 10, "cached_price": 1, "calls": [{"at": 0, "parts": {"date": ["9:00", 10], "rules": ["v1", 500], "chapter": ["light", 3000]}, "question": 40}, {"at": 60, "parts": {"date": ["9:01", 10], "rules": ["v1", 500], "chapter": ["light", 3000]}, "question": 60}]}

Output
{"bill": 39700, "now": 71200, "order": ["rules", "chapter", "date"]}
```

Today the date comes first and is new every minute, so 3500 repeated tokens behind it are paid in full each time.

## Understand The Problem

- One changed part spoils the cache for everything after it, however large that is.
- `ttl` counts from the latest call that sent the same beginning, not from the first.
- A beginning below `least` is worth nothing, so a small steady part alone may not help.

> **Note:** Before you change the order, check that the answers stay as good. Often it is enough to move the date to the end, beside the question.

## Coming Up With The Solution

### Example 1: a tone note against a chapter

Tone has 5 tokens and two versions that take turns. The chapter has 4000 tokens and changes after every second question. With tone in front, each new chapter is sent in full for both tones. With the chapter in front, every second call finds its 4000 tokens.

**Why this example?** The part with fewer versions is not the one to put first here; the tokens saved decide.

### Brute force

For each order compare each call with all earlier ones and count how many parts agree from the front. It is right, and with 40 calls and 120 orders it makes about 94000 comparisons.

### Optimal

Write one function for the bill of one order. It keeps a dict from each row of versions to the time when it was last sent, so each call asks once for each beginning. Then try all orders, starting from today's, and change only when the bill is strictly smaller.

## Writing The Solution

Read the input, call `best_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k! · n · k) per case and the extra space is O(n · k).

Common mistake: Sorting the parts by how seldom they change. It is a good first guess, but it does not see sizes, parts that change together, or the time limit.

**What changes most goes last, and the log says whether that is true.**
