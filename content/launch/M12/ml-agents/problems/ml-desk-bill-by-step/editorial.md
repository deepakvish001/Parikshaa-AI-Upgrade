## Problem

**Work out what every step of a helper costs and how much each tool is responsible for.**

```text
Input          Output
1              0.250000 0.104000 0.184000
3 2 1000 100   0.104000 0.434000
200 20 1000
50 30 40
220 500 10
1 0 1
```

Step 2 reads 1270 tokens. 1000 come from the cache for 20 rupees a million and 270 are fresh for 200, and 30 tokens are written for 1000: 0.02 + 0.054 + 0.03 = 0.104 rupees.

## Understand The Problem

- A step never pays for reading its own answer; the next step does.
- The cached part depends on what the step before read, not on what this step reads.
- A tool's bill is the bill of the steps in which it ran.

> **Note:** The long result of a tool looks free in its own step, but every later step reads it again.

## Coming Up With The Solution

### Example 1: three steps by hand

Let `start` be 300, `block` 200, and let every step add 100 tokens. The steps read 300, 400 and 500. Cached are 0, then 200 because 300 holds one whole block, then 400 because 400 holds two.

**Why this example?** The second and third step show both cases: a block that is cut off and one that fits exactly.

### Brute force

Add up the conversation again for every step. With 20,000 steps that is about 200 million additions.

### Optimal

A running sum of `out + res`, shifted by one place and raised by `start`, gives what all steps read. Shift this once more, cut it down to multiples of `block`, and you have the cached tokens. Then the three prices are plain array sums. Keep whole numbers until the end and divide by a million last. For the tools use a grouped sum such as `np.bincount` with weights.

## Writing The Solution

Read the input, call `desk_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + tools) and the extra space is O(n + tools).

Common mistake: Writing `by_tool[tool] += bill`. When a tool ran several times, only its last bill stays.

**The past is paid for again in every step, so keep it short.**
