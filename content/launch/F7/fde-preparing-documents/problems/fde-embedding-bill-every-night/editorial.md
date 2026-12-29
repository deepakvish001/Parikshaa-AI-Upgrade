## Problem

**Bring the index up to tonight's manuals, pay only for changed texts, and never take a reading error for a deletion.**

```text
Input
1
{"batch": 2, "index": [{"id": "TR-20#1", "manual": "TR-20", "page": 1, "text": "Switch off."}, {"id": "TR-20#2", "manual": "TR-20", "page": 1, "text": "Dry the seat."}, {"id": "KH-8#1", "manual": "KH-8", "page": 1, "text": "Use oil."}], "tonight": {"TR-20": [{"id": "TR-20#1", "page": 1, "text": "Switch off."}, {"id": "TR-20#3", "page": 2, "text": "Start it."}]}}

Output
{"calls": 1, "deleted": ["KH-8#1", "TR-20#2"], "index": {"TR-20#1": ["TR-20", 1, "11:h off."], "TR-20#3": ["TR-20", 2, "9:rt it."]}, "put": ["TR-20#3"], "set_page": [], "texts": 1}
```

One part is unchanged, one is new, one is gone from its manual, and one manual is gone as a whole. So there is one text to pay and two parts to delete.

## Understand The Problem

- `None` means "I do not know". A list, even an empty one, means "I have looked".
- The page is kept beside the vector and not in it, so changing it is free.
- If you run the program again on the same evening, nothing is done.

> **Note:** When you change to another embedding model, all vectors must be made again. Many teams put the name of the model into the mark, so this happens by itself.

## Coming Up With The Solution

### Example 1: 5 parts, of which 2 are unchanged, 1 has a new page and 2 have the same new text, with a batch of 10

The two unchanged ones need nothing. One `set_page`. The two others need the same vector: one text, one call, two `put`.

**Why this example?** Five parts lead to one paid text, which is the difference between the two bills.

### Brute force

Say for each ID by itself what must happen, from the two lists of texts. This gives the right numbers for a check, but it does not talk to the index and the service.

### Optimal

Go over tonight's parts once. Equal mark: at most `set_page`. Otherwise note the part and put its text under its mark into a dict. Then send the texts in groups of `batch`, store the vectors by mark, and write all noted parts. At the end look at each old row: it is deleted if its ID did not come tonight and its manual is not one that failed to open.

## Writing The Solution

Read the input, call `update_index`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) for n parts tonight and m in the index and the extra space is O(n + m).

Common mistake: Deleting everything that did not come tonight. It is right on 364 nights and empties half the index on the night when the drive is away.

**Pay for changes only, and delete only what you have looked for.**
