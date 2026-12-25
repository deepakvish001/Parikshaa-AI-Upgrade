## Problem

**Find the most lead changes in a counting that shows all the photos, or -1.**

```text
Input   Output
2       3
4 3
1 1
```

The board passes 1 - 1 and ends at 4 - 3. One ballot each side reaches 1 - 1, with one first leader and no change. If B led first, the next 5 ballots (A gets 3, B gets 2) can go A, B, B, A, A, which changes the lead at the first ballot and then after every two, 3 times in all.

## Understand The Problem

- The photos come shuffled, but votes only grow, so the total votes give their order.
- Two photos with the same total must be identical.
- A tie does not erase the memory of who led last.

> **Note:** Votes reach 10^9, so no solution may walk ballot by ballot.

## Coming Up With The Solution

### Example 1: two swings in a gap

Start at 0 - 0 and take one photo 2 - 3. Say A leads first with 1 - 0. Left are 1 ballot for A and 3 for B. B needs 2 ballots to lead at 1 - 2: one change. Then A needs 2 ballots but has 1. So 1 change. If B leads first: from 0 - 1, A takes 2 to lead at 2 - 1, then B takes 2 to lead at 2 - 3, which is 2 changes.

**Why this example?** It shows that the choice of the first leader changes the answer.

### Brute force

Move one ballot at a time over every board that the photos allow and keep the best count. It needs about A times B boards, impossible for votes near 10^9.

### Optimal

Sort by total and check that neither score ever drops. In a gap, the margin and the last leader are known. The first change needs as many ballots for the other side as it takes to get one ahead; each later change needs 2, alternating sides. That gives a formula. More changes are always at least as good, so keep only the best count for each last leader.

## Writing The Solution

Read the input, call `maxLeadChanges`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lead-changes-from-scoreboard-p-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: always letting A lead first, or forgetting the previous leader when a photo shows a tie.

**With free order inside a gap, only the budgets matter: each swing has a fixed price.**
