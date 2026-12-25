## Problem

**Count the starts s up to n for which the digit total of k consecutive tickets is divisible by m.**

```text
Input      Output
6500 2 7   931
```

With k = 2 and m = 7, a book is lucky when the digit sums of s and s + 1 add to a multiple of 7. This happens for 931 of the 6500 starts.

## Understand The Problem

- A book is `k` consecutive tickets, and only its start must be at most `n`.
- The total adds digits, not ticket numbers.
- Books overlap, so each start is counted on its own.

> **Note:** Since `k ≤ 1000`, a book crosses from one block of a thousand into the next at most once.

## Coming Up With The Solution

### Example 1: a book that crosses a thousand

Take s = 9998 and k = 4. The tickets are 9998 to 10001. Here h = 9 and l = 998. Two tickets use h = 9, two use h + 1 = 10. The digit sum of h drops from 9 to 1, which is 1 - 9 · 1.

**Why this example?** It shows that only the number of trailing 9s decides how the next high part differs.

### Brute force

Slide a window over all tickets. With n near 10^18 this never ends.

### Optimal

Write s = 1000h + l. If c tickets fall into the next thousand, the total is k · S(h), plus the sum of the low parts, plus c · (1 - 9t). The last two depend on l and t only. For every t count the h below the limit by S(h) mod m, using a table of digit strings. Then pair the classes with a histogram over the 1000 values of l. The last partial block is checked directly.

## Writing The Solution

Read the input, call `luckyBooks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-ticket-books-digit-tot-run]]

The time complexity is O(18 · (180 · m + 1000)) and the extra space is O(18 · m + 1000).

Common mistake: taking the next high part to have digit sum S(h) + 1. That is wrong whenever h ends in 9.

**A short window over a huge range splits into a small low part and a high part you only count.**
