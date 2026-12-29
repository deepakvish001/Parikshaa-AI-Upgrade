## Problem

**Share a few calls fairly among many chats, know when to stop, and hand over the best that was reached.**

```text
Input
1
{"max_tries": 3, "calls": 5, "chats": [{"id": "c1", "replies": [{"request": {"to": "Goa"}, "errors": []}]}, {"id": "c2", "replies": [{"request": {"to": "Leh"}, "errors": ["date", "class"]}, {"request": {"to": "Leh", "date": "2027-01-04"}, "errors": ["class"]}, {"request": {"to": "Leh", "date": "2027-01-04", "class": "economy"}, "errors": []}]}]}

Output
{"asked": [["c1", []], ["c2", []], ["c2", ["date", "class"]], ["c2", ["class"]]], "result": {"c1": {"request": {"to": "Goa"}, "status": "done"}, "c2": {"request": {"class": "economy", "date": "2027-01-04", "to": "Leh"}, "status": "done"}}}
```

One chat is closed in the first round, so the later rounds have only `c2`. Its errors go down from two to one to none.

## Understand The Problem

- There are two limits. One protects the budget from a chat, the other protects the contract.
- `stuck` saves calls: the same errors mean that the model did not understand them.
- The best request is not always the last one.

> **Note:** On a real desk each status goes to its own list. Many chats that are `stuck` on one field usually point to a poor prompt or a wrong check.

## Coming Up With The Solution

### Example 1: two chats and three calls

Chat p has the errors `to`, `date`, and then only `date`. Chat q times out. Round one: p, then q. Round two: p again, and the third call is used. Both are open, so both get `calls`. p keeps the request with one error, q has none.

**Why this example?** It shows that a timeout costs a call, and that a chat can be better off and still not done.

### Brute force

Play each chat alone to its end, give each call its round, sort all the calls and cut the list at the budget. It is right, but it needs the answers of calls that were never made.

### Optimal

Keep the open chats in a queue. Take the front one, count the call, send its last errors, and update its record. If it is still open it goes to the back. The rounds come by themselves, and both limits are checked at one place.

## Writing The Solution

Read the input, call `clear_queue`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c + k) per case, c chats and k calls and the extra space is O(c).

Common mistake: Trying again inside a loop for each chat. It is the natural way to write it, and the first bad chat eats the whole evening.

**A limit is only useful together with a plan for what happens when it is reached.**
