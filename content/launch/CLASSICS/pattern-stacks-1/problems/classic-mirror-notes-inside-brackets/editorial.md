## Problem

**Turn round the text of every bracket pair, innermost first, and print the letters that remain.**

```text
Input      Output
a(b(cd))   acdb
```

In `a(b(cd))` the inner part becomes `dc`, so the outer pair holds `bdc`. Turned round that is `cdb`, and the note reads `acdb`.

## Understand The Problem

- Every bracket has a partner, so each pair is well defined.
- A letter inside two pairs is turned twice and faces forward again.
- Pairs side by side are independent, but a pair around them also swaps their places.

> **Note:** Brackets never appear in the answer. They only say where the reading changes direction.

## Coming Up With The Solution

### Example 1: two parts inside one

Take `((ab)(cd))`. The inner parts become `ba` and `dc`. The outer pair turns `badc` into `cdab`. By walking, we enter at the far end, so `cd` comes first, read forward, and then `ab`.

**Why this example?** It shows both effects together: letters turn twice, and the two parts change places.

### Brute force

Cut out an innermost pair, turn its text and put it back, again and again. With 25000 nested pairs around 50000 letters, that moves over a billion letters.

### Optimal

A turned part is just the same text read from the other side. Store each bracket's partner using a stack of open positions. Then read from position 0, going right. At a bracket, jump to the partner and flip the direction. At a letter, write it. Then take one step. No bracket is entered more than twice and each letter is written once. So the work is O(n). An interviewer may next ask to do it without the second pass, using a list of parts that can be joined from either end.

## Writing The Solution

Read the input, call `readNote`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mirror-notes-inside-br-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: turning the text for real at every closing bracket. It passes small notes and times out on deep ones.

**Do not move the text; change the direction in which you read it.**
