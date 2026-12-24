## Problem

**Keep at most limit apps open and answer three kinds of operations.**

```text
Input   Output
2 6     -1
O 5     -1
O 8     5
P       5
O 3     8
P       0
C 5
```

Apps 5 and 8 are opened, so the previous app is 5. Opening 3 makes three apps with room for two, so 5 is closed. The previous app is now 8, and closing 5 finds nothing.

## Understand The Problem

- `O app` moves the app to the newest place and may close the oldest.
- `C app` removes it from any place.
- `P` only looks at the second newest and changes nothing.

> **Note:** Looking at an app that is already open never closes anything.

## Coming Up With The Solution

### Example 1: a close from the middle

With room for 3, open 1, 2, 3. Close 2. The order is 1, 3. Now `P` gives 1. Opening 4 gives three apps and closes nothing.

**Why this example?** It shows that removal from the middle must keep the other apps in order.

### Brute force

Keep a list and search it for the app on every operation. With 25000 open apps this is hundreds of millions of steps.

### Optimal

Keep a map from app to a node in a chain linked both ways. To open, unhook the node if it exists and join it at the newest end, then drop the oldest if there are too many. To close, unhook and forget it. The second node from the newest end answers `P`.

## Writing The Solution

Make one `OpenApps`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:phone-open-apps-limit-run]]

The time complexity is O(q) and the extra space is O(limit).

Common mistake: not moving an already open app to the newest end.

**When removal can happen anywhere, link both ways.**
