## Problem

**Find the cheapest walk to halt n in hops of 1, 2 or 3 where two hops in a row are never equal.**

```text
Input         Output
6             11
9 1 9 1 9 1
```

The cheap halts 2, 4 and 6 need hop 2 three times, which is not allowed. The best allowed walk, for example halts 2, 3 and 6, costs 11.

## Understand The Problem

- `fee[i]` is paid for sleeping at halt `i`.
- A hop is 1, 2 or 3 halts.
- Two days in a row need different lengths.

> **Note:** The fee of the last halt is always paid.

## Coming Up With The Solution

### Example 1: cheapest way in is not always best

Take fees 1, 1, 1, 100. To reach halt 3, one hop of 3 costs 1, while hops 1 and 2 cost 2. From the hop of 3 you cannot hop 3 again, but you can hop 1, giving 101 at halt 4. The other choices are compared the same way, and hops of 1 and 3 reach halt 4 for 101 too.

**Why this example?** It shows that the last hop decides what comes next, so one number per halt is not enough.

### Brute force

Try every allowed series of hops and keep the cheapest. The number of series grows exponentially, so 100000 halts are impossible.

### Optimal

Two walks that stand on the same halt can differ in what they may do next, if their last hops differ. So the state is the halt together with the last length. `cost[i][d]` is the cheapest way to sleep at halt `i` when the last hop was `d`. It came from halt `i - d`, where the hop before was some other length `e`. Take the smaller of the two allowed costs and add `fee[i]`. At the start, halt 0, all three values are 0, so any first hop is allowed. The answer is the smallest of the three at halt `n`.

## Writing The Solution

Read the input, call `cheapestYatra`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:yatra-hops-never-same-twice-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping only the cheapest cost per halt with its hop, which drops a slightly dearer walk that could continue better.

**If a rule looks at your previous move, put that move into the state.**
