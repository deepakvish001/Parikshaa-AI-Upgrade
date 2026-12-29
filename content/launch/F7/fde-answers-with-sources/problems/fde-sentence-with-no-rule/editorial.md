## Problem

**Send only sentences that at least one of their own sources really carries.**

```text
Input
1
{"need": 60, "sources": ["Gates close at 9 pm.", "Guests may not stay overnight in the hostel."], "sentences": [{"text": "Gates close at 9 pm.", "marks": [1]}, {"text": "Guests may stay overnight.", "marks": [2]}]}

Output
{"dropped": [1], "kept": [{"marks": [1], "text": "Gates close at 9 pm."}]}
```

"Guests may stay overnight" shares every word with its source, but the source says no. Words alone would have let it pass.

## Understand The Problem

- Numbers must all be there; for words a share is enough, since the model may use its own.
- `marks` in the result name only the sources that hold, so a reader never opens the wrong page.
- A dropped sentence can take the next one with it.

> **Note:** This is a rough test. It cannot see that "must" and "may" differ. Teams add a second model for that, and keep these cheap checks in front.

## Coming Up With The Solution

### Example 1: two sentences on the mess bill

"The bill is Rs 90" has no mark and borrows `[1]` from "It is due on the 5th [1]". Source 1 says Rs 900, due on the 5th. The first is dropped for its number, and the second, though true, goes with it.

**Why this example?** One wrong number removes both, as a reader would ask "What is due?"

### Brute force

Look forward for the marks of each sentence, count words one by one, then remove pointing sentences round after round. Every sentence may be read many times.

### Optimal

Work out the facts of each source once. Hand marks on from the back. Then walk forward: test numbers, no and words for each mark, and keep one flag for "the last one was dropped".

## Writing The Solution

Read the input, call `keep_supported`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · c) per case, c the marks of a sentence and the extra space is O(m).

Common mistake: Joining all cited sources before the test. "The late fee is Rs 750" then passes, with the fee of one rule and the number of another.

**One sentence, one source, and all three tests.**
