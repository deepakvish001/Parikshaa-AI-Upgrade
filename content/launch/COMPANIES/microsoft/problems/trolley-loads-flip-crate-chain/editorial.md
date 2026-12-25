## Problem

**Follow the chain, cut it into loads by weight, and list the crates with every closed load reversed.**

```text
Input       Output
5 5 3       1 3 5 2 4
2 3 4 1 2
4 5 1 2 0
```

The chain starts at 3 and goes 3, 1, 4, 2, 5. The first load closes at crate 1 with weight 6 and comes out as 1, 3. The second closes at crate 5 and comes out as 5, 2, 4.

## Understand The Problem

- `next[i]` is a link, so the order of crates comes from following it, not from their numbers.
- A load closes the moment its total is `limit` or more.
- Only closed loads are reversed; the leftover is not.

> **Note:** The total can reach 50000 million, so it needs a 64 bit type.

## Coming Up With The Solution

### Example 1: exact hits and a leftover

Take weights 4, 1, 3, 2, 1 along the chain and limit 4. The first crate alone closes a load. Then 1 and 3 make exactly 4, so they close and come out as 3 then 1. The last two weigh only 3, so they stay as they are.

**Why this example?** It has a load of one crate, an exact hit and a leftover, the three places where code usually slips.

### Brute force

Write the chain as a list, repeatedly count how many front crates reach the limit, and cut them off. Summing and cutting again each time costs O(n²) or worse.

### Optimal

One walk is enough. Push every crate on a stack and add its weight. When the total reaches the limit, pop the whole stack into the answer, which reverses it for free, and set the total to 0. When the chain ends, copy what is still on the stack from bottom to top. Each crate is pushed once and popped once, so the time is O(n).

## Writing The Solution

Read the input, call `flipLoads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trolley-loads-flip-crate-chain-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: reversing the last load even though it never reached the limit, or using `>` where the rule says the limit or more.

**A stack reverses a group; the only question is when to empty it.**
