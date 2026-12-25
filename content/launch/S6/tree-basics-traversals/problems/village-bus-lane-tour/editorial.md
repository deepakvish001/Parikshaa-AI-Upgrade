## Problem

**List the stops with each stop between its left side and its right side.**

```text
Input       Output
5           7 9 4 5 2
5 9 2 7 4
```

The bus keeps going left until 7, which has no left road. Then it picks up on the way back: 9, 4, 5 and at last 2.

## Understand The Problem

- Each number is a stop, and `-1` means no road on that side.
- The first number is the panchayat stop.
- A stop is picked up exactly once.

> **Note:** The first pick up is not the panchayat stop. It is the stop you reach by always going left.

## Coming Up With The Solution

### Example 1: a right turn that bends left

Take `4 6 1 -1 8`. Stop 6 has no left road, so 6 is first. Then its right road, stop 8. Then stop 4, then stop 1. The order is 6 8 4 1.

**Why this example?** A stop with no left road is picked up at once, which shows the rule in its smallest form.

### Brute force

You can keep a stack of the stops still waiting and pop one when its left side is over. It is O(n) but easy to get wrong by hand.

### Optimal

Each stop wants: left side, itself, right side. This is called inorder. In code, call the function on the left child, add the number, then call it on the right child. A missing child returns at once. Each stop is added once.

## Writing The Solution

Read the input, call `busStops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:village-bus-lane-tour-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking the value on arrival. That is preorder, and it starts with the panchayat stop.

**Inorder means left, node, right.**
