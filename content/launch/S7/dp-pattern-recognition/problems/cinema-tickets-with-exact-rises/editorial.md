## Problem

**Count the numbers from `a` to `b` with exactly `k` rises.**

```text
Input      Output
10 130 1   57
```

Among two-digit numbers, 36 have a second digit larger than the first. From 100 to 130 another 21 numbers have one rise, so the answer is 57.

## Understand The Problem

- A rise compares two neighbouring digits only.
- The range can hold 10^18 numbers, so you cannot visit them.
- `k` counts rises exactly, not at least.

> **Note:** The first digit of a number has nothing before it, so it can never be a rise.

## Coming Up With The Solution

### Example 1: all numbers up to 25 with no rise

The one-digit numbers 1 to 9 have no rise. In the tens, only 10 and 11 qualify, because 12 to 19 rise. In the twenties, 20, 21 and 22 qualify. The total is 14.

**Why this example?** It shows that equal and falling digits are both fine, and only a larger digit counts.

### Brute force

Test each number from a to b and count its rises. With a range of 10^18 numbers this never finishes.

### Optimal

Let `ways[length][last][need]` be the number of ways to add `length` digits after digit `last` and get `need` more rises. Fill it from short to long. To count up to x, first add all numbers shorter than x. Then fix the digits of x from the left: at each place try every smaller digit and add the table value. At the end add x itself if it qualifies. Answer with count(b) minus count(a − 1).

## Writing The Solution

Read the input, call `countTickets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cinema-tickets-with-exact-rise-run]]

The time complexity is O(19 · 10 · 19 · 10) and the extra space is O(19 · 10 · 19).

Common mistake: letting a leading zero take part. A number never starts with 0, so the first place starts from digit 1.

**When numbers are huge but their digits are few, build them digit by digit and remember only what the rule needs.**
