## Problem

**List the tops of the charts left after the racks in `gone` are removed, in reading order.**

```text
Input   Output
5       3
2 3     1 4 5
4 5
0 0
0 0
0 0
1
2
```

Only rack 2 goes. Its children 4 and 5 lose their parent and become tops. Rack 1 stays a top and rack 3 stays under it. The answer is 3 tops: 1, 4, 5.

## Understand The Problem

- `left` and `right` give the racks under each rack; 0 means none.
- A top is a rack that stays and has no parent that stays right above it.
- Removing a rack never removes the racks under it.

> **Note:** Rack numbers do not tell the reading order, so sorting the tops by number gives wrong answers.

## Coming Up With The Solution

### Example 1: a removed rack in the middle of a chain

Take racks in a chain 1, 2, 3, 4 and remove rack 2 and rack 4. Rack 1 is a top. Rack 2 is gone. Rack 3 hangs under a removed rack, so it is a top. Rack 4 is gone. The tops are 1 and 3.

**Why this example?** It shows that only the rack directly above decides, not the whole path up.

### Brute force

For each rack, look for its parent by scanning all racks, and search the removed list. Then sort the tops by their route from the top. It is correct but quadratic.

### Optimal

Store the removed racks in an array of true and false, so one question costs one step. Walk from rack 1 with your own stack. Push the right child first and then the left one, so the left is read first. When a child is pushed, remember whether its parent is removed. A rack that is read, stays and has that mark is a top. Every rack is read once, so the time is O(n + k).

## Writing The Solution

Read the input, call `chartTops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-library-racks-after-re-run]]

The time complexity is O(n + k) and the extra space is O(n).

Common mistake: asking a plain list whether a rack is removed. It is fine for ten racks and too slow for sixty thousand.

**Whether a node starts a new tree depends only on its parent, so pass that one fact down.**
