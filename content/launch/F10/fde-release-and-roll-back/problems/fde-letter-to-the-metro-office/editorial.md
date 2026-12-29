## Problem

**Tell one customer what will be different between the version they run and the version they get.**

```text
Input
1
{"changes": [{"id": 71, "in": "5.8.0", "part": "cards", "kind": "fixed", "text": "Card slot beeps once"}, {"id": 83, "in": "5.9.0", "part": "all", "kind": "act", "text": "Printer paper must be 80 mm"}, {"id": 80, "in": "5.8.1", "part": "coins", "kind": "new", "text": "Takes the new 20 rupee coin"}, {"id": 84, "in": "5.9.0", "part": "passes", "kind": "new", "text": "Student passes"}, {"id": 90, "in": "5.9.1", "part": "coins", "kind": "fixed", "text": "Coin box alarm sounds once"}], "runs": "5.8.0", "goes_to": "5.9.0", "parts": ["cards", "coins"]}

Output
{"act": ["Printer paper must be 80 mm"], "fixed": [], "new": ["Takes the new 20 rupee coin"]}
```

Her machines go from `5.8.0` to `5.9.0`. Two changes lie between and concern her: the coin of `5.8.1` and the paper size of `5.9.0`.

## Understand The Problem

- The range is open at `runs` and closed at `goes_to`.
- A pair cancels only when both halves lie in the range.
- `act` stands apart, because those lines need work before the night of the update.

> **Note:** The same change list gives a different letter to every customer, so the letter is made, never copied.

## Coming Up With The Solution

### Example 1: a metro that skipped two versions

Runs `2.9.0`, goes to `2.11.0`. Change 4 of `2.10.0` adds a sound, change 6 of `2.11.0` undoes it, change 5 of `2.10.0` fixes the coin box. The range holds 4, 5 and 6; 4 and 6 cancel; the letter has one line, change 5.

**Why this example?** As texts, `2.10.0` would stand before `2.9.0` and the letter would be empty.

### Brute force

Compare every change with every other one to find the pairs. With 60 changes that is 3,600 looks a case, which is fine here but not needed.

### Optimal

Turn each version into three numbers and keep the changes of the range. Put their ids in a set. A change whose `undoes` is in the set removes itself and its partner. Filter the rest by part and `inside`, sort by version and id, and deal the texts into three lists.

## Writing The Solution

Read the input, call `letter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case and the extra space is O(n).

Common mistake: Dropping every change that has `undoes`. When the old change is on the customer's machines, taking it back is the news they most need.

**Write the letter from where the customer stands, not from the newest release.**
