## Problem

**Let equal questions that wait at the same time share one model call, through failures, late news and people who leave.**

```text
Input
1
{"tries": 2, "old": 30, "events": [{"at": 0, "who": "Asha", "ask": "K712 en"}, {"at": 2, "who": "Bilal", "ask": "K712 en"}, {"at": 3, "who": "Chitra", "ask": "K712 hi"}, {"at": 5, "answer": 1, "text": "Belt 4"}, {"at": 6, "leave": "Chitra"}, {"at": 8, "who": "Dev", "ask": "K712 en"}, {"at": 9, "fail": 3}, {"at": 12, "answer": 4, "text": "Belt 5"}]}

Output
[[0, "start", 1, "K712 en"], [3, "start", 2, "K712 hi"], [5, "send", "Asha", "Belt 4"], [5, "send", "Bilal", "Belt 4"], [6, "cancel", 2], [8, "start", 3, "K712 en"], [9, "start", 4, "K712 en"], [12, "send", "Dev", "Belt 5"]]
```

Four people cost four calls, but only because one of them speaks another language and one call failed. Dev came after the answer, so he could not share it.

## Understand The Problem

- Sharing is about calls that are still running. What is over belongs to the cache.
- The limit `old` keeps a late question from an answer that knows less than the passenger.
- The group, not one person, owns the call.

> **Note:** Such a group lives in the memory of one server. With ten servers there are at most ten calls instead of 140, which is mostly good enough.

## Coming Up With The Solution

### Example 1: two waves of questions

With `old` 5, Asha asks at 0 and starts call 1. Ravi asks at 7: call 1 is 7 seconds old, so call 2 starts. At 8 Asha's answer comes. Now only call 2 runs, and Meena, who asks at 9, joins it. If the people were kept under the key, the answer of call 1 would have wiped out Ravi.

**Why this example?** It shows why the call number must be the name of a group, and the key only one of its properties.

### Brute force

One row for each waiting passenger in one list. Each event reads the whole list, which is easy to believe and slow only with a crowd.

### Optimal

A dict from call number to a record. Because numbers grow, the last record with a key is the call started last. `answer` and `fail` first take the record out: if there is none, the news is old. A failure puts the same record back under the new number, with a new start and one more call used. Leaving takes the name out of each record and cancels a record that has become empty.

## Writing The Solution

Make one `Together`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(e · w) per case and the extra space is O(w).

Common mistake: Cancelling when the first passenger leaves. In tests with one passenger it looks right.

**Share the work, but keep for each person their own place in the queue.**
