## Problem

**Run each part of the trip only when what it needs is there, and say of the rest why it did not run.**

```text
Input
1
{"parts": [{"name": "camp", "needs": ["jeep"], "after": []}, {"name": "jeep", "needs": ["permit"], "after": []}, {"name": "permit", "needs": [], "after": []}, {"name": "bus", "needs": [], "after": []}], "hands": 2, "fails": ["permit"]}

Output
{"parts": {"bus": {"is": "done"}, "camp": {"because": ["permit"], "is": "blocked"}, "jeep": {"because": ["permit"], "is": "blocked"}, "permit": {"is": "failed"}}, "rounds": [["permit", "bus"]]}
```

`permit` and `bus` go in round 1. The permit fails, so `jeep` is blocked, and `camp` behind it too. The bus has nothing to do with it and is done.

## Understand The Problem

- `needs` asks for success, `after` only for an end.
- Blocking runs through the plan in no fixed order: the camp may stand above the jeep.
- `stuck` is a mistake in the plan, `blocked` is something that happened.

> **Note:** The plan is written by a model, so parts that wait for each other or for a helicopter really come. They must end the run with a clear word and not hang it.

## Coming Up With The Solution

### Example 1: a raft trip with one hand

`guide` fails in round 1, so `raft` is blocked. `bus` runs in round 2. The price sheet is after `raft` and `bus`, so round 3 is the price sheet.

**Why this example?** A blocked part never ran, and still it lets the price sheet go on.

### Brute force

First work out for each part everything it needs, near or far. Then a part is blocked when one of these failed. This is short, but these sets grow with the square of the plan.

### Optimal

Keep one state for each part. Before a round, spread the blocking until nothing changes. Then collect the parts whose needs are done and whose `after` parts have any state, cut to `hands`, and run them. When none is ready, the parts without a state are stuck. For the reasons walk back along `needs` with a set of seen names.

## Writing The Solution

Read the input, call `run_plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds · (n + links)) per case, a little more where blocking spreads backwards and the extra space is O(n + links).

Common mistake: Going once through the plan to mark blocked parts. If the camp stands above the jeep, it is looked at too early and ends as stuck.

**Give the customer the part that failed, not the part that had to wait for it.**
