## Problem

**Choose guests with the largest total joy, never a guest together with their inviter.**

```text
Input         Output
6             21
5 8 4 6 3 7
1 1 2 2 3
```

Grandmother and the three guests at the bottom do not invite each other, so all four can sit. Together they give 21.

## Understand The Problem

- `inviter[i]` links guest `i` to one earlier guest, so the guests form a tree.
- Only direct links matter: a grandparent and grandchild may both sit.
- Negative guests can simply stay away.

> **Note:** An empty stage is a valid choice, so the answer is at least 0.

## Coming Up With The Solution

### Example 1: a short chain of three

Take joys 4, 10, 5 in a chain. Guest 3 has sit 5 and stand 0. Guest 2 has sit 10 + 0 = 10 and stand max(5, 0) = 5. Guest 1 has sit 4 + 5 = 9 and stand max(10, 5) = 10. The answer is 10.

**Why this example?** Taking both ends gives 9, but the middle guest alone gives 10. No fixed pattern of levels can be trusted.

### Brute force

Try every set of guests and check the rule. With 100000 guests the number of sets is far beyond any computer.

### Optimal

Once you know whether guest v sits, the groups under each invitee are independent. Keep sit[v] and stand[v]. A sitting guest adds the stand value of every invitee. A standing guest adds the larger of the two values of every invitee. Since inviters have smaller numbers, fill the values from guest n down to guest 2. The answer is max(sit[1], stand[1]).

## Writing The Solution

Read the input, call `bestStage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wedding-stage-no-inviter-pair-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: picking all even levels or all odd levels. The best set often mixes them.

**When a choice affects only neighbours, keep one state for each choice at every node.**
