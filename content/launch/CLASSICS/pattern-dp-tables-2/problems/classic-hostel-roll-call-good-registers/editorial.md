## Problem

**For each n, count the strings of P, A, L with at most one A and no LLL, modulo a prime.**

```text
Input   Output
3       8 3 19
2 1 3
```

For 2 nights there are 9 strings and only `AA` breaks a rule, giving 8. The other two answers are 3 and 19.

## Understand The Problem

- At most one `A` means 0 or 1, anywhere in the record.
- `LL` is fine, `LLL` is not.
- `P` and `A` both end a run of late days.

> **Note:** Listing the strings is hopeless, because there are 3^n of them. Count groups of records that behave the same way in the future.

## Coming Up With The Solution

### Example 1: two nights, followed by a third

Start with 1 empty record. After 1 night the states are: no `A` and no late at the end (the record `P`) 1, no `A` with one late (`L`) 1, one `A` (`A`) 1, total 3. After 2 nights there are 8 records, and after 3 nights there are 19.

**Why this example?** It shows that the future of a record depends only on the two facts, not on its whole text.

### Brute force

Build all strings of length n and test both rules. For n = 100 that is already 3^100 strings.

### Optimal

Call a state by the number of `A` used (0 or 1) and the late nights at the end (0, 1 or 2). `P` moves to late 0 and keeps the `A` count. `L` adds one late and is allowed only below 2. `A` is allowed only if no `A` is used, and moves to one `A` and late 0. So 6 numbers describe all records of one length. Fill them from length 1 to the largest `n` once, and store the sum for each length.

## Writing The Solution

Read the input, call `countRecords`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hostel-roll-call-good-run]]

The time complexity is O(N + q), N is the largest n and the extra space is O(N).

Common mistake: counting again from the start for each question. It is correct, but 10^4 questions of length 10^5 take 10^9 steps.

**Count states, not strings, and share the table between all questions.**
