## Problem

**Find the fewest marks to insert so that every `(` is closed by its own `))`.**

```text
Input   Output
(()))   1
```

Two buses go out. The next two marks form a pair and close the second trip. One `)` is left alone, so one more `)` is inserted and the first trip closes. The answer is 1.

## Understand The Problem

- A return is exactly two `)` with nothing between them.
- A trip closed by a pair is always the latest one still open.
- An open trip left at the end costs 2 marks.

> **Note:** The two signatures must touch. Counting that each `(` gets two `)` somewhere later is not enough.

## Coming Up With The Solution

### Example 1: a bus that leaves between the two signatures

Take `()())`. A bus leaves. The next mark is `)` but the one after it is `(`, so insert `)` here and close the trip. Then a bus leaves and `))` closes it. One mark was inserted.

**Why this example?** The totals of the marks give the wrong idea here, because a new bus stands between two signatures.

### Brute force

Try every insertion before every mark and keep the cheapest cost for each number of open trips. With 100000 marks this is about 10^10 steps, far too slow.

### Optimal

A mark can only be helped by what is missing around it, so fix problems at once. Push each `(`. On `)`, use the next mark if it is also `)`, else insert one. Pop the latest trip, or insert a `(` if none is open. Finally add two for each trip left. A counter can replace the stack.

## Writing The Solution

Read the input, call `fewestMarks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-depot-log-two-signatur-run]]

The time complexity is O(n) and the extra space is O(1) with a counter, O(n) with a stack.

Common mistake: keeping only a count of `)` owed, which lets two signatures of one bus stand apart.

**Treat `))` as one closing bracket, and pay for each half that is missing.**
