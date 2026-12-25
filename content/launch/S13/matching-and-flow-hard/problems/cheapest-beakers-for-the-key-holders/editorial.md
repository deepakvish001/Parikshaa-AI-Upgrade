## Problem

**Buy beakers for as few rupees as possible so that every chemist gets enough from the cupboards they can open.**

```text
Input   Output
3 3     14
1 1 0
5 2 3
100 3
110 1
011 2
```

Cupboard 1 alone is 2 short, and it is the most expensive, so 2 beakers at 5 rupees cannot be avoided. All three cupboards together are 4 short. The other 2 beakers go to the cheapest cupboard at 2 rupees. The total is 14.

## Understand The Problem

- A chemist may mix beakers from all the cupboards that the keys open.
- New beakers are open to everyone with the key, not only to one chemist.
- The cost can pass 32 bits.

> **Note:** With only 16 cupboards there are 65536 sets of cupboards. That is small enough to look at all of them.

## Coming Up With The Solution

### Example 1: a shortage hidden by a rich neighbour

Take cupboards A, B and C with prices 9, 5 and 1, and stock 9, 0 and 0. One chemist opens only B and needs 2. A alone is not short. A and B together have 9 beakers for a need of 2, so they are not short. But B alone is 2 short. So 2 must be bought within A and B, at B. The cost is 10.

**Why this example?** Checking only the whole group A and B finds no shortage. The subset B shows it.

### Brute force

Try all ways to buy and test each with a matching. Even 6 beakers for 5 cupboards give thousands of ways, so the real limits are hopeless.

### Optimal

Inside any set `S` you must buy at least the need of the chemists who can use only `S`, minus its stock. Number the cupboards from the most expensive, and let `G[i]` be the largest shortage among the subsets of the first `i`. So at least `G[i]` beakers are bought there. These shortages are supermodular, so one purchase reaches every `G[i]` exactly: cupboard `i` gets `G[i] - G[i-1]`. No plan is cheaper. Subset sums give the needs in `m · 2^m` steps.

## Writing The Solution

Read the input, call `cheapestBeakers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cheapest-beakers-for-the-key-h-run]]

The time complexity is O(k · m + m · 2^m) and the extra space is O(2^m).

Common mistake: Checking only the first `i` cupboards as one group and not all their subsets.

**Shortages of sets tell what must be bought, and paying the dearest cupboards first makes them exact.**
