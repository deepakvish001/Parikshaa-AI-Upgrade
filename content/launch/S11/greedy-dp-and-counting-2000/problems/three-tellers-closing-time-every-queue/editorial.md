## Problem

**Add up the closing time of the three tellers over all `m^n` queues.**

```text
Input   Output
4 2     42
```

With 4 customers and times 1 or 2, the 16 queues have closing times that add to 42.

## Understand The Problem

- Customers keep their order in the queue.
- Each goes to the teller who is free first, and which one of equal tellers does not matter.
- Each time from 1 to `m` is possible for each customer.

> **Note:** The loads of the tellers can be large, but the two extra loads over the smallest one never exceed `m`.

## Coming Up With The Solution

### Example 1: one step of the state

Say the extra loads are `a = 2`, `b = 5`. A customer of length 4 goes to the free teller, who now has 4. The smallest load is 2, so 2 minutes pass and the new extras are 2 and 3.

**Why this example?** It shows the range `a < x ≤ b`, where time `a` passes.

### Brute force

Play every queue. With `m = 100` and `n = 300` there are 100^300 queues.

### Optimal

The state is the pair `(a, b)`. The closing time is the time passed in all steps plus `b` at the end. A step passes `min(x, a)`, and summed over all `x` that is a number depending only on `a`, so weigh it with the count of queues in the state. For the counts: `x ≤ a` sends `(a, b)` to `(a−x, b−x)`, the same difference `b−a`. `a < x ≤ b` sends it to `(x−a, b−a)`. `x > b` sends it to `(b−a, x−a)`. Each of the three is a suffix, a total or a prefix of one diagonal `b−a`, so each new state costs O(1).

## Writing The Solution

Read the input, call `totalClosing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-tellers-closing-time-eve-run]]

The time complexity is O(n · m^2) and the extra space is O(m^2).

Common mistake: keeping the three loads themselves, or trying every `x` from every state.

**In greedy load balancing, only the differences of the loads matter.**
