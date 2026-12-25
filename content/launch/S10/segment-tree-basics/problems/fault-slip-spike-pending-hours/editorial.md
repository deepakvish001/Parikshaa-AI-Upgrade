## Problem

**Play a range of the diary on an empty pile, with slots being rewritten, and give the hours left.**

```text
Input         Output
5 4           0
5 3 -1 4 -2   9
2 1 5         5
2 1 4
1 3 0
2 1 5
```

For slots 1 to 5 the pile holds 5 and 3, the crew takes the 3, a 4 arrives, and the last crew takes 4 and 5. Nothing is left, so 0.

## Understand The Problem

- A positive slot adds one slip with that many hours.
- A negative slot removes that many slips from the top, or all of them.
- The answer is a sum of hours, not a count.

> **Note:** A crew of one block can reach slips that were put there by an earlier block.

## Coming Up With The Solution

### Example 1: two blocks of slots

Left block 6, 2, 9 leaves three slips. Right block -2, 4 takes two older slips and leaves one slip of 4 hours. Together the slips 6 and 4 stay, which is 10 hours. Only the oldest slip of the left block survived.

**Why this example?** The right block needs nothing but a count of takes, while the left block must give the hours of its oldest slips.

### Brute force

Play the slots of the range on a list. A question costs up to 30000 steps, and 30000 questions make about 9 · 10^8.

### Optimal

Inside one block, every take first cancels a slip of the same block. What remains is some takes on older slips and then some slips that stay. To join, let `alive` be the left slips minus the right takes. If `alive` is positive, the oldest `alive` slips of the left stay; otherwise the extra takes move to older slips. To find the hours of the oldest `k` slips of a node, look at how many slips of its left child stay: go left if that is enough, else add all their hours and go right. A question goes through its covering nodes from right to left, carrying the takes that wait.

## Writing The Solution

Read the input, call `pendingHours`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fault-slip-spike-pending-hours-run]]

The time complexity is O((n + q · log n) · log n) and the extra space is O(n).

Common mistake: keeping the newest slips of the left half. The takes of the right half always remove the newest ones.

**Cancel inside a block first; only the leftovers matter to its neighbours.**
