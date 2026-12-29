## Problem

**Do a thing once for each request, however often and in whatever words the model asks for it.**

```text
Input
1
{"cards": {"book_van": {"same": ["order", "leg"], "free": ["note"]}}, "calls": [{"request": "Q-1", "id": "c-1", "tool": "book_van", "args": {"order": "R-310", "leg": "delivery", "slot": "Tue 10-12"}}, {"request": "Q-1", "id": "c-2", "tool": "book_van", "args": {"slot": "Tue 10-12", "leg": "delivery", "order": "R-310"}}, {"request": "Q-1", "id": "c-3", "tool": "book_van", "args": {"order": "R-310", "leg": "pickup", "slot": "Tue 10-12"}}], "refuse": []}

Output
{"answers": [{"ok": true, "ref": "D-1"}, {"ok": true, "ref": "D-1"}, {"ok": true, "ref": "D-2"}], "desk": [["book_van", {"leg": "delivery", "order": "R-310", "slot": "Tue 10-12"}], ["book_van", {"leg": "pickup", "order": "R-310", "slot": "Tue 10-12"}]]}
```

The two delivery calls differ in the `id` and in the order of their fields. The request, the tool, `R-310` and `delivery` are equal, so it is one van.

## Understand The Problem

- Which fields name the thing is a decision for each tool, made with the customer. It stands on the card.
- Other details are no repeat and no new thing. They are a question for the model.
- Refused means not done.

> **Note:** To change the slot of a booked van the agent needs a tool of its own, such as `move_van`. Case 4 is what leads the model there.

## Coming Up With The Solution

### Example 1: a hold for two days, then for five

`hold_item` for the bed, 2 days: done, `D-1`. The same with 5 days: "done before", with 2 days in `first`. The same with 2 days again: the answer `D-1`.

**Why this example?** The clash in the middle must not overwrite what was really done.

### Brute force

Compare each call with every earlier call that worked, field by field. It is right and grows with the length of the talk.

### Optimal

Make a text key from request, tool and the `same` values with `json.dumps`, so that the parts stay apart and the key survives the trip to disk. Under it keep the answer and the args. Then compare the details, without empty ones.

## Writing The Solution

Read the input, call `do_once`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(a) per call and the extra space is O(c).

Common mistake: Using the call's `id` as the key. It protects against a line sent twice, but a model that plans again gives a new `id` to the old wish.

**A repeat is known by its meaning, not by its number.**
