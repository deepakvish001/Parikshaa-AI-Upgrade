## Problem

**Put a proof into the row that fits its words, without making the counter wait.**

```text
Input
1
{"tries": 2, "rows": {"701": {"design": "K2", "words": "Asha weds Ravi", "advance": 2000, "proof": ""}}, "make": ["701"], "takes": [40], "counter": []}

Output
{"drawings": 1, "rows": {"701": {"advance": 2000, "design": "K2", "proof": "K2: Asha weds Ravi", "words": "Asha weds Ravi"}}, "said": ["done"], "waited": 0}
```

Nothing happens during the drawing. The row after it says the same as before, so the proof goes in.

## Understand The Problem

- The lock protects the row. The drawing needs only a copy of two fields, not the row.
- Without the lock two things can go wrong: your proof can be too old, and your write can wipe out what others wrote.
- An advance does not change the picture. A cancelled order must not come back.

> **Note:** On a test machine with one user this program looks perfect. Ask who else uses the row while it is held.

## Coming Up With The Solution

### Example 1: order 810, two drawings allowed

The words say "Mira weds Jay". Read, unlock, draw. Meanwhile the counter writes an advance of 1000 and the aunt changes "Jay" to "Jai". Lock and read: the words differ, so unlock and draw again. This time nothing changes. The proof goes into the row with the advance of 1000.

**Why this example?** One row gets both kinds of change, one that matters for the picture and one that does not.

### Brute force

Lock, read, draw, write, unlock. The result is always right, and that is why nobody saw the fault: it costs everybody else a minute.

### Optimal

One loop. Under the lock read the row. Gone: say so. If the proof in your hand was made from the same design and words, put it into this very row and write. Otherwise unlock, and if a drawing is left, draw from what the row says now and come back.

## Writing The Solution

Read the input, call `make_proof`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(tries) drawings per order and the extra space is O(1).

Common mistake: Writing back the row from before the drawing. The proof is fine, and the father's 5,000 rupees are gone from the system.

**Hold a lock for as long as you write, never for as long as you wait.**
