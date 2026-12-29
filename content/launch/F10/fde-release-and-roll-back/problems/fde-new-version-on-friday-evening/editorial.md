## Problem

**Decide every minute whether a new version may spread, must wait or has to go, by comparing it with the old one.**

```text
Input
1
{"rules": {"window": 3, "enough": 20, "least": 3, "times": 2, "bad": 2, "good": 3, "ignore": ["declined"]}, "minutes": [[{"tries": 20, "errors": {}}, {"tries": 200, "errors": {"bank": 2}}], [{"tries": 20, "errors": {}}, {"tries": 200, "errors": {"bank": 2}}], [{"tries": 20, "errors": {}}, {"tries": 200, "errors": {"bank": 2}}], [{"tries": 20, "errors": {"printer": 5}}, {"tries": 200, "errors": {"bank": 2}}], [{"tries": 20, "errors": {"printer": 4}}, {"tries": 200, "errors": {"bank": 2}}], [{"tries": 20, "errors": {}}, {"tries": 200, "errors": {}}]]}

Output
["stay", "stay", "next", "stay", "go back", "go back"]
```

After three good minutes the answer is `"next"`. The fresh window then shows 25% against 1%, and in the minute after it 22.5% against 1%: two bad minutes in a row.

## Understand The Problem

- The two groups differ in size, so only rates can be compared.
- `least` keeps one unlucky ticket from ending a release.
- A minute with too few tries says nothing, so it changes no count.

> **Note:** Going back is the safe side. It needs few minutes, while spreading needs many.

## Coming Up With The Solution

### Example 1: a slow bank, then a broken printer driver

Window 1, times 2, bad 2. Minute 1: new 4 of 10, old 40 of 100: equal, good. Minute 2: new 3 of 10, old 10 of 100: 30% is more than 20%, bad. Minute 3: new 5 of 10, old 5 of 100: bad again, `"go back"`.

**Why this example?** The first minute has the most errors of the old group and is still good.

### Brute force

Keep all minutes and add up the window again each time. With 150 minutes and a window of 30 that is 4,500 rows a case, still quick, but a real watch runs for weeks.

### Optimal

Keep the window in a queue with four running sums. Compare by multiplying across, with the silent old group apart. Then move the two counts, and empty everything after `"next"`.

## Writing The Solution

Make one `Watch`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per minute, beside the kinds of errors and the extra space is O(w) for a window of w minutes.

Common mistake: Leaving the old minutes in the window after `"next"`. The good past of twenty stations then hides the trouble of the next hundred.

**Ask "worse than the old one right now?", never only "many errors?".**
