## Problem

**Copy a whole store over several nights, then keep up with its changes, and lose nothing in between.**

```text
Input
1
{"pages": 3, "limit": 2, "takes": 100, "changes": [{"at": 1000, "lot": "G1", "bags": 40}, {"at": 1500, "lot": "G2", "bags": 25}, {"at": 2000, "lot": "G3", "bags": 60}, {"at": 30000, "lot": "G2", "bags": 5}, {"at": 90000, "lot": "G4", "bags": 12}], "nights": [10200, 70200, 130200]}

Output
[{"changes": [10], "lots": ["", "G2"], "portal": {"G1": 40, "G2": 25, "G3": 60}}, {"changes": [10], "lots": [], "portal": {"G1": 40, "G2": 5, "G3": 60}}, {"changes": [70], "lots": [], "portal": {"G1": 40, "G2": 5, "G3": 60, "G4": 12}}]
```

The copy begins at second 10 and ends the same night. Both the first and the second `changes` call ask from 10; the third asks from 70, when the second began.

## Understand The Problem

- The copy is not a photo of one moment. Its first lots are nights older than its last ones.
- A full page at the end of the night proves nothing: there may be more.
- `gone` rows are the only sign that a copied lot was sold.

> **Note:** Asking from a little too early costs some repeated rows. Asking from a little too late costs a customer's trust.

## Coming Up With The Solution

### Example 1: three lots, one a night

Night 1 copies G1 and notes the time 5. Night 2 copies G2. During the day G1 is emptied. Night 3 copies G3, night 4 gets an empty page and asks for changes from 5. The answer says that G1 is gone.

**Why this example?** With the time of night 4, G1 would stay on the portal for ever.

### Brute force

Write the whole story as one program that pauses at the end of each night. It is easy to read, but a real program is started anew each night and has only its state.

### Optimal

Keep `after`, `since` and `copied` in the state. Set `since` before the first page. While the copy is not finished, read pages until a short one comes or the night's pages are used up. Then read the clock, ask for changes, put or remove each row, and only now move `since`.

## Writing The Solution

Read the input, call `nightly`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) per night for m rows received and the extra space is O(1) in the state.

Common mistake: Setting `since` when the copy ends, because that is where the changes begin. They began with the first page.

**Note the time first, then copy.**
