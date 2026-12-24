## Problem

**Find how many desks lie on the longest chain from the top desk downwards.**

```text
Input              Output
7                  3
10 4 6 8 -1 -1 3
```

The top desk 10 has desks 4 and 6 below. Under 4 there is 8 and under 6 there is 3. Both chains have 3 desks.

## Understand The Problem

- Each number is one desk, and `-1` means there is no desk there.
- A chain always starts at the top and only goes down.
- The length counts desks, not the steps between them.

> **Note:** The desk numbers do not matter at all. Only the shape of the tree decides the answer.

## Coming Up With The Solution

### Example 1: one long side

Take `2 7 1 -1 -1 8`. The top desk 2 has desks 7 and 1 below it. Desk 7 has nothing below, so it answers 1. Desk 1 has one desk, 8, which answers 1, so desk 1 answers 2. The top desk takes the larger of 1 and 2 and adds itself, which gives 3.

**Why this example?** The two sides have different lengths, so you must choose the larger one and not add them.

### Brute force

Give every desk a level number, one more than the desk above it, and keep the largest. It is also O(n), but it needs the tree stored in arrays.

### Optimal

Ask a smaller question at every desk: how long is the longest chain that starts here? A missing desk answers 0. A real desk asks its left and right desk first, takes the larger answer and adds 1 for itself. The answer of the top desk is the answer of the problem. Every desk is visited once, so the time is O(n). The call stack is as deep as the tree.

## Writing The Solution

Read the input, call `longestChain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:desks-on-the-longest-approval-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: adding the two answers. That counts desks on both sides, which is not one chain going down.

**Get the answers from the children first, then build the answer of the parent.**
