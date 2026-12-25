## Problem

**Pick start transformers of least total cost so that the pulses test all of them.**

```text
Input         Output
6             3 12
2 3 2 3 6 5
5 1 1 4 7 3
```

Transformers 1 and 4 have no incoming line, so both are bought. Their pulses cover 1 to 4. The loop of 5 and 6 is fed by nobody else, and 6 is its cheaper member.

## Understand The Problem

- `to[i]` is the single next transformer of `i`, so a pulse never chooses its way.
- A pulse started at a transformer tests everything that lies ahead of it.
- The answer is the pair: number of pulses, total cost.

> **Note:** All costs are positive, so no useless pulse is ever part of the cheapest choice.

## Coming Up With The Solution

### Example 1: one tail and one closed loop

Take 4 transformers with to = 2, 2, 4, 3 and costs 6, 1, 5, 2. Nothing feeds 1, so 1 is bought for 6 and tests 1 and 2. Transformers 3 and 4 form a loop with no way in. Its cheaper member is 4 at 2. The answer is 2 pulses, cost 8.

**Why this example?** It shows both cases: a start that is forced even though its neighbour is cheaper, and a loop where you may choose.

### Brute force

Try every set of starts and follow the pulses. There are 2^n sets, which is hopeless even for n = 40.

### Optimal

A transformer with no incoming line can only be tested by its own pulse, so it is bought. Walk from each of them and mark what is tested. Every unmarked transformer has an incoming line, and it cannot come from a marked part, because a walk would have followed it forward. So the unmarked ones form closed loops with no tails. Each loop needs exactly one pulse and any member will do, so take the cheapest.

## Writing The Solution

Read the input, call `cheapestPulses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cheapest-test-pulses-for-all-t-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: buying one pulse for every loop, even when a tail already runs into it.

**In a one-way-out network, sources are forced and only closed loops give a choice.**
