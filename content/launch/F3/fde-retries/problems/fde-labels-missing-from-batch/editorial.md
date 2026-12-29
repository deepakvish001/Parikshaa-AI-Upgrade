## Problem

**Get as many labels as possible in a few rounds, ask only for what is open, and account for every parcel.**

```text
Input
1
{"refs": ["P1", "P2", "P3"], "size": 2, "rounds": 3, "parts": {"P1": [503], "P2": [429]}, "calls": {}}

Output
{"result": {"failed": {}, "labels": {"P1": "L-P1", "P2": "L-P2", "P3": "L-P3"}}, "sent": [["P1", "P2"], ["P3"], ["P1", "P2"]]}
```

P1 and P2 come back with 503 and 429, which may pass. P3 has its label after round 1, so the third call holds only P1 and P2.

## Understand The Problem

- The status of the call speaks about the call; each part has its own.
- A missing part is a failure too, only a silent one.
- The groups are cut anew in every round, so the open parts of several groups travel together.

> **Note:** In a live program you also wait between two rounds, longer each time. It is left out here so that the groups stay in view.

## Coming Up With The Solution

### Example 1: five labels, size 2, two rounds

Round 1 sends AB, CD, E. B is missing and D has 500. Round 2 sends one call, BD. If B is missing again, `failed` holds B with `None`.

**Why this example?** Two half good groups become one small call, and the parcel without a label has a name.

### Brute force

Keep the whole history of every reference and build the open list again from it in each round. It gives the same groups but stores up to `rounds` entries for each parcel, of which only the last is needed.

### Optimal

Remove repeats and keep the order. In each round cut the open list into groups. Put the results into a dict by `ref`, then walk through the group that was sent, so nothing can be lost. A label settles a reference, a final status too, and all others go into the next open list.

## Writing The Solution

Read the input, call `get_labels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds * n) and the extra space is O(n).

Common mistake: Walking through the results and not through the group. The parts that the courier forgot are then in neither list, and the shop finds out at the packing table.

**Count what you sent, not what came back.**
