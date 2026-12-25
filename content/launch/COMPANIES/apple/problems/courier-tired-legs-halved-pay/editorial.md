## Problem

**Choose which orders to take so that the halved pays add up to as much as possible.**

```text
Input         Output
4             25
10 10 10 10
```

With four orders of 10, taking, resting, taking and taking earns 10, then 10, then 5. No other choice reaches more than 25.

## Understand The Problem

- Tiredness decides the pay: `v / 2^t`, rounded down.
- A rest lowers it by one, not to zero.
- Orders are taken or lost in their given order.

> **Note:** Choosing greedily fails, because a take now makes later orders cheaper.

## Coming Up With The Solution

### Example 1: a big order after two small ones

Take pays 4, 4, 40. Taking all gives 4, 2 and 10, total 16. Resting on the second gives 4, 0 and 40, total 44, because the rest brings tiredness back to 0 before the big order. So the small order is worth giving up.

**Why this example?** It shows that a rest pays off later, not at the moment you take it.

### Brute force

Try take and rest for every order. That is 2^n plans, hopeless for 80000 orders.

### Optimal

The only thing the past leaves behind is the tiredness, so keep the best total for each level. Now bound it: every pay is below 2^30, so at tiredness 30 an order pays 0. Taking it then only makes things worse than resting, so levels above 30 are never needed. Each order updates 31 states: rest moves `t` to `t-1`, take moves it to `t+1` and adds `v >> t`.

## Writing The Solution

Read the input, call `bestEarning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:courier-tired-legs-halved-pay-run]]

The time complexity is O(31 · n) and the extra space is O(31).

Common mistake: letting one rest reset tiredness to 0, or keeping one state for every level up to n.

**When a penalty doubles each step, only about thirty steps can ever matter.**
