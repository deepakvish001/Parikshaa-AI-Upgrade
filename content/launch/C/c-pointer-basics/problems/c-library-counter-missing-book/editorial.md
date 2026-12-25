## Problem

**How do we find a book's copy count, and stay safe when the book is not there?**

```text
Input      Output
3 4        lent 1 0
11 25 40   none 1
1 0 2      none 2
11         unknown
11
25
99
```

Book 11 sits in slot 1 with one copy, so it is lent once and then there is none. Book 25 is in slot 2 with zero copies. No slot holds 99, so the search gives NULL.

## Understand The Problem

- A missing book and an empty slot are different answers: `unknown` and `none k`.
- The search gives back the address of the count, so `lend` changes the real array.

> **Note:** `NULL` is a pointer that points to nothing; reading `*count` when it is NULL crashes the program.

## Coming Up With The Solution

### Example 1: a repeated number

Take slots with numbers 5 and 5 and copies 0 and 4. A request for 5 stops at slot 1 and returns `&copies[0]`. That pointer is not NULL, so `lend` reads it, finds 0 and returns 0. The answer is `none 1`, although slot 2 has copies, because the rule uses only the first slot.

**Why this example?** it shows that a zero count and a NULL pointer are not the same thing.

### Brute force

Scan all slots for each request and remember the first match. With 1000 slots and 5000 requests that is at most 5 million steps, which is fast enough.

### Optimal

Return `&copies[i]` at the first match and `NULL` when the loop ends without one. In `lend`, the NULL test comes first. After it, `*count` is safe: return 0 if it is zero, else subtract one through the pointer and return 1. Because the pointer refers to the array itself, the next request sees the new count.

## Writing The Solution

Read the input, call `find_copies`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * q) and the extra space is O(1).

Common mistake: returning NULL when the count is zero, which turns "no copy" into "unknown book".

**Check a pointer for NULL before you follow it.**
