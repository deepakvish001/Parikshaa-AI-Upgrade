## Problem

**Let the changed agent live through Monday again with Monday's answers, and say where it would have done something else.**

```text
Input
1
{"trace": [{"tool": "price", "args": {"boat": "B-7", "request": 11}, "answer": 9000}, {"tool": "hold", "args": {"boat": "B-7", "request": 12}, "answer": "held"}, {"tool": "price", "args": {"boat": "B-7", "request": 13}, "answer": 9500}], "changing": ["hold"], "ignore": ["request"], "calls": [{"tool": "price", "args": {"request": 71, "boat": "B-7"}}, {"tool": "hold", "args": {"request": 72, "boat": "B-7"}}, {"tool": "price", "args": {"request": 73, "boat": "B-7"}}], "text": "It costs 9500."}

Output
{"given": [9000, "held", 9500], "returned": {"end": "done", "not_asked": 0, "text": "It costs 9500."}}
```

Both prices are asked with the same args. The first stands before the hold and gets 9000, the second after it and gets 9500.

## Understand The Problem

- Lookups may come in another order, and that is no mistake of the agent.
- A hold in another order or for another boat is another trip.
- `left` is not a failure. It tells the team which call a person should look at.

> **Note:** Collect twenty such chats of real complaints, and each change of the agent can be tried on all of them in a minute, with no supplier and no bill.

## Coming Up With The Solution

### Example 1: a price asked three times

The record has the price twice in one section, 9000 and 9200. The agent asks three times and gets 9000, 9200 and 9200. All answers were given, so `not_asked` is 0 for this section.

**Why this example?** It shows both rules, one after the other and then the last again.

### Brute force

For each call of the agent find the holds before and after the present place in the record, and compare the call with everything between them. It is right but reads the record again and again.

### Optimal

Make a text from each call without the ignored fields and with sorted names. Cut the record at its changing calls into dicts from text to answers. Then keep the number of the section and a count for each text. A changing call moves one section on and empties the counts.

## Writing The Solution

Read the input, call `replay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(size of the trace and the calls) and the extra space is O(size of the trace).

Common mistake: One dict from call to answer for the whole record. It seems to work until the same question is asked before and after a hold, which is exactly where the wrong price came from.

**A recorded answer is true only for the moment in which it was given.**
