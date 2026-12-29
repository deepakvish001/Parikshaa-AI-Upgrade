## Problem

**Put every lot that was read into exactly one count, and say in one word whether somebody must look.**

```text
Input
2
{"read": ["L-101", "L-102", "L-103", "L-104"], "answers": [{"lot": "L-101", "did": "added"}, {"lot": "L-102", "did": "refused", "why": "rate is missing"}, {"lot": "L-103", "did": "same"}, {"lot": "L-104", "did": "refused", "why": "rate is missing"}]}
{"read": ["L-101", "L-102"], "answers": [{"lot": "L-101", "did": "updated"}, {"lot": "L-102", "did": "same"}]}

Output
{"added": 1, "read": 4, "reasons": [["rate is missing", 2, ["L-102", "L-104"]]], "refused": 2, "same": 1, "unanswered": 0, "updated": 0, "verdict": "look"}
{"added": 0, "read": 2, "reasons": [], "refused": 0, "same": 1, "unanswered": 0, "updated": 1, "verdict": "good"}
```

On night 1 the counts 1, 1 and 2 add up to the 4 lots read, and the 2 refused lots share one reason. On night 2 nothing is left to look at.

## Understand The Problem

- `read` is the truth about tonight; `answers` is only what the portal said.
- An unanswered lot is not the same as a refused one: nobody knows yet what happened to it.

> **Note:** The first three lots of a reason are enough for Farida to open one and see what is wrong.

## Coming Up With The Solution

### Example 1: five lots of onions

Read 5 lots. The answers say added, refused, refused, and then updated for the second lot again. Now 1 is added, 1 updated, 1 refused, and 2 have no answer. The sum is 5.

**Why this example?** It shows both traps at once: a repeated answer and silence.

### Brute force

For each lot, search all answers from the end. It is right, but it reads the answers again for every lot.

### Optimal

Write the answers into a dict by lot, so that a later one replaces an earlier one. Then walk through `read` once. Each lot adds 1 to one count, and a refused lot also joins the list of its reason. Sort the reasons, then choose the verdict from top to bottom.

## Writing The Solution

Read the input, call `night_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r + a) per night, and a sort of the reasons and the extra space is O(r + a).

Common mistake: Counting the answers instead of the lots. After a night with repeated calls the message says that more lots were updated than were read.

**Count the records you read, not the replies you got.**
