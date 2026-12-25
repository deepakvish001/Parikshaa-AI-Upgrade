## Problem

**Give every actor a slot so that own costs plus w times the slot gaps is smallest.**

```text
Input   Output
2 3 1   2
9 5 0
0 5 9
1 2 1
```

Each actor has a free slot, but they are 2 apart. With w = 1 the gap costs 2, less than any way of closing it.

## Understand The Problem

- A slot's own cost can be any value, with no order.
- A pair pays for every slot between them.
- One actor with no pair takes the cheapest slot.

> **Note:** Moving one actor at a time can get stuck.

## Coming Up With The Solution

### Example 1: a group that must move together

Three friends pay 0 in slot 1 and 4 in slot 2, and each two of them are tied with w = 5. A fourth actor pays 100 in slot 1 and 0 in slot 2, and is tied to each friend with w = 5. With everybody in the cheapest slot the total is 15. One friend moving alone raises it to 24. All three moving together pay 12, which is the best.

**Why this example?** Every single move looks bad, yet moving the whole group is better.

### Brute force

Try all K^n assignments. With 10 slots and 80 actors this is impossible.

### Optimal

For actor i build a path source, x1, ..., x(K-1), sink whose K edges carry the costs of the K slots. Cutting edge t means slot t. Add a huge backward edge between neighbouring nodes of the path, so that the source side is always a beginning of the chain and each chain is cut once. For a pair add w both ways between equal positions. If the slots are a and b, exactly |a - b| of these edges are cut. So the cut value equals the total cost, and the minimum cut is the answer.

## Writing The Solution

Read the input, call `cheapestSchedule`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rehearsal-call-slots-with-gap-run]]

The time complexity is O(max flow on n · K nodes) and the extra space is O(K · (n + m)).

Common mistake: joining pairs one way only, so that a gap is free whenever the second actor comes later.

**Ordered choices become a chain; a cost per step of difference becomes edges between the chains.**
