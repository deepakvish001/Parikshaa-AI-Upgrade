## Problem

**Make one list out of two rankings whose numbers do not speak the same language.**

```text
Input
2
{"engines": [{"name": "words", "better": "high", "rows": [["CYC/2#1", 120], ["PEN/14#2", 390]]}, {"name": "meaning", "better": "low", "rows": [["CYC/2#4", 210]]}], "k": 5}
{"engines": [{"name": "words", "better": "high", "rows": [["RAT/3#1", 55]]}, {"name": "meaning", "better": "low", "rows": null}], "k": 5}

Output
{"down": [], "hits": [["CYC/2", 32522], ["PEN/14", 16393]]}
{"down": ["meaning"], "hits": [["RAT/3", 16393]]}
```

CYC/2 is second in one list and first in the other. Together it has 32522 points and passes PEN/14, which only one engine found.

## Understand The Problem

- `better` belongs to the engine; read it, never guess it from the size of the numbers.
- Places are places of circulars, not of pieces.
- An engine that is down gives no points and is named, so that somebody notices.

> **Note:** The 60 makes the first places nearly equal: 16393 and 16129. So being found by both engines counts more than being first in one of them.

## Coming Up With The Solution

### Example 1: two engines and three circulars

Words: X 50, X 49, Y 10. Meaning, low: Y 3, Z 8. By words X has place 1 and Y place 2. By meaning Y has place 1 and Z place 2. Y gets 16129 + 16393 = 32522, X 16393, Z 16129.

**Why this example?** It shows that Y wins without being the best by words, and that the second piece of X takes no place.

### Brute force

Give each circular its best number, then count for each one how many stand before it. That is the place without any sorting, in quadratic time.

### Optimal

For each engine sort `(signed number, circular)`. Walk down with a set of circulars seen; a new one gets the size of the set as its place, and its points go into one dict. Sort the dict at the end.

## Writing The Solution

Read the input, call `join`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r log r) per case and the extra space is O(r).

Common mistake: Stretching both scores to 0 to 1 and adding them. One strange score at the top then presses all the others together, and the screen changes with every question.

**When scores cannot be compared, compare places.**
