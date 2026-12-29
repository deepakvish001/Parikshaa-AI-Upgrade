## Problem

**Shorten the few very slow replies with a second copy, without copying writes and without doubling the traffic.**

```text
Input
1
{"after": 1000, "share": 100, "questions": [{"deadline": 9000, "writes": false, "copies": [[700, true], [600, true]]}, {"deadline": 9000, "writes": false, "copies": [[9500, true], [600, false]]}, {"deadline": 500, "writes": false, "copies": [[700, true], [600, true]]}]}

Output
[{"at": 700, "cancelled": [], "starts": [0], "text": "from copy 1"}, {"at": 9000, "cancelled": [1], "starts": [0, 1000], "text": null}, {"at": 500, "cancelled": [1], "starts": [0], "text": null}]
```

Question 2 shows both limits at work: a failed copy decides nothing, and the deadline ends the waiting.

## Understand The Problem

- A hedge is not a retry. The first copy goes on running and may still win.
- The wait `after` should be longer than most replies need. Then few copies go out, and they go where they help.
- The count keeps us honest on a bad evening, when every reply is slow and copies would only add to the load.

> **Note:** Measure `after` from your own log: the time within which 9 of 10 replies came. Look at it again after each change of the model.

## Coming Up With The Solution

### Example 1: one slow and one broken reply

`after` is 800 and copies are allowed. Copy 1 would need 5000. At 800 copy 2 starts and fails at 1000. Copy 1 is still running, so we wait on, and its answer comes at 5000. If copy 1 had failed at 300, copy 2 would have started at 300, and no third copy would come after it.

**Why this example?** It shows that a failure means two different things, with another copy running and without one.

### Brute force

Both durations are in the test, so the winner can be worked out without waiting. A real client does not know them, but this checks the rules well.

### Optimal

Decide at the beginning whether a second copy may start at all. Then loop while a copy is running. As long as copy 2 may start, wait only until `after`, otherwise until the deadline. A good reply cancels the rest and returns. A bad reply and the end of the short wait lead to the same place: start copy 2 if there is still time. The deadline leaves the loop, and what runs is cancelled.

## Writing The Solution

Make one `Hedger`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per question and the extra space is O(1).

Common mistake: Hedging everything. A call that opens a claim needs a key against doing it twice before anybody may repeat it.

**Pay for a few extra calls where they save the most waiting, and count them.**
