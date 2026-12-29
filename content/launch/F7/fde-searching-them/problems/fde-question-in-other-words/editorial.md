## Problem

**Rank only the rows that can be compared with the question, by the direction they point.**

```text
Input
2
{"question": {"model": "v2", "vec": [3, 4]}, "rows": [{"id": "PEN-014", "model": "v2", "vec": [6, 8]}, {"id": "CYC-002", "model": "v2", "vec": [4, 0]}, {"id": "PON-007", "model": "v1", "vec": [1, 2, 2]}], "k": 2}
{"question": {"model": "v2", "vec": [1, 1]}, "rows": [{"id": "RAT-005", "model": "v2", "vec": null}, {"id": "RAT-003", "model": "v2", "vec": [2, 1]}], "k": 5}

Output
{"hits": [["PEN-014", 1.0], ["CYC-002", 0.6]], "redo": ["PON-007"]}
{"hits": [["RAT-003", 0.9487]], "redo": ["RAT-005"]}
```

PEN-014 is the question's vector doubled, so its cosine is 1. CYC-002 gives 0.6. PON-007 was made by the old model and goes to `redo`.

## Understand The Problem

- `redo` is a list of work for the vendor, not an error.
- A vector of zeros has no direction, and its length would be a division by zero.
- Round first, then compare: the same direction can differ in the last digit.

> **Note:** Real tables hold thousands of values for each text, and a special index finds the near ones without looking at every row. The two rules here stay the same.

## Coming Up With The Solution

### Example 1: a table where one row in three is old

The question is (0, 2). An old row (0, 5) goes to `redo`. A new row (1, 1) gives 2 / (2 · 1.4142) = 0.7071. A new row (90, 10) has the product 20, much more than 2, but its cosine is 0.1104. The order is (1, 1), then (90, 10).

**Why this example?** It shows both faults at once: size is not nearness, and an old row can look perfect.

### Brute force

Give every vector the length 1, then take products, and search the best row `k` times. The answer is right, with a full search for each place.

### Optimal

Go through the rows once. Put a row with another model, without a vector or with only zeros into `redo`. For the others keep the rounded cosine. Sort by cosine downwards and by ID, then cut at `k`.

## Writing The Solution

Read the input, call `nearest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d + n log n) per case and the extra space is O(n).

Common mistake: Checking only that the two vectors have the same number of values. The code then runs without an error and ranks nonsense.

**Two vectors may be compared only when one model made both.**
