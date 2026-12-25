## Problem

**How do you combine dependent and independent asynchronous answers so that each failure is reported correctly and nothing blocks?**

```text
Input           Output
2 6             asked record 2 insurance 2 bill 0
record 1 ok 7   wait
bill 1 ok 900   wait
ins 1 ok 200    patient 1: pay 700
record 2 ok 3   wait
ins 2 ok 50     wait
bill 2 ok 40    patient 2: pay 0
                paid 2 failed 0 total 700
```

Patient 1's line needs all three answers, so it appears with the insurance: 900 − 200. For patient 2 the cover beats the bill, giving `pay 0`, and then `allOf` lets the summary run.

## Understand The Problem

- Record and insurance are asked before any answer exists.
- The bill can be asked only from inside a stage that has the ward code.

> **Note:** the answers come in any order, so nothing may assume who finishes last.

## Coming Up With The Solution

### Example 1: a record that is lost

Patient 1: the insurance answers `ok 30`, and nothing is printed, because the chain is still open. Then the record fails with `lost`. The `handle` stage turns this into the text `no record: lost`, without asking for a bill. `thenCombine` now has both sides and completes the line.

**Why this example?** the failure became an ordinary value at the step where it happened.

### Brute force

Calling `join` on the record, then the bill, then the insurance reads like plain code, but `join` waits for an answer that only arrives after your method returns, so the program is stuck.

### Optimal

Ask `insurance` at once and turn its failure into 0 with `exceptionally`. Ask `record`, and in a `handle` stage either build the failed text or ask the bill and handle its failure; `thenCompose` flattens the future inside the future. Join the two sides with `thenCombine`. For the summary, `allOf` completes after every line, and `join` is safe there. Unwrap a `CompletionException` before reading the message.

## Writing The Solution

Read the input, call `line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p) and the extra space is O(p).

Common mistake: one `exceptionally` at the end, which can no longer say which step failed and receives a wrapped message.

**Handle a failure where you still know what failed.**
