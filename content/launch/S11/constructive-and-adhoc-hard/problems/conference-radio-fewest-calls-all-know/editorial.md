## Problem

**Make every keeper know all the news with the fewest radio calls of at most `k` people.**

```text
Input   Output
1       4
4 2     2 1 3
        2 2 4
        2 3 4
        2 1 2
```

After two calls inside two pairs, each pair knows two pieces of news. Two more calls, each with one keeper from either pair, give everyone all four.

## Understand The Problem

- A call mixes the knowledge of 2 to `k` keepers completely.
- Order matters: news travels only through later calls.
- Only the number of calls has to be smallest; who is in them is free.

> **Note:** Letting one keeper collect and then announce is correct but never the best when `n` is larger than `k`.

## Coming Up With The Solution

### Example 1: a team of four on a two-person radio

Take `n = 6`, `k = 2`. Keepers 5 and 6 first report to keepers 1 and 2. The team 1, 2, 3, 4 calls in rows (1,2), (3,4) and columns (1,3), (2,4). Now all four know everything. Keepers 5 and 6 are called back. That is 8 calls.

**Why this example?** It shows the three stages: report in, mix in a small team, report back.

### Brute force

Try every possible sequence of calls, shortest first. The number of sequences explodes, so it works only for about 6 keepers.

### Optimal

If `n > k*k`, take a team of `k*k`. The others report in chunks of `k-1`, the team makes `k` row calls and `k` column calls, and the same chunk calls bring the answer back. Otherwise cut the keepers into `r = ceil(n/k)` groups. After each group has talked, a call with one keeper from every group knows all, and later calls only need one informed member. If the last group has size `s` with `r-1+s <= k`, it skips its own call and joins the first mixing call.

## Writing The Solution

Read the input, call `radioCalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:conference-radio-fewest-calls-run]]

The time complexity is O(n·√n) at most and the extra space is O(n).

Common mistake: forgetting the tiny last group, which wastes exactly one call.

**Informing several people in one call is what saves calls at the end.**
