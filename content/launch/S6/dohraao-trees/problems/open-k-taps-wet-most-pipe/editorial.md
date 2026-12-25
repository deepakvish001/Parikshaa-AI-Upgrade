## Problem

**Choose at most k joints so that the filled pipe from the tank is as long as possible.**

```text
Input       Output
6 2         15
1 1 2 2 3
4 3 6 5 2
```

Joint 4 gives 4 + 6 = 10 metres. The next best addition is 5 metres, from joint 6 or joint 5.

## Understand The Problem

- Water fills the whole way from the tank to each tap.
- Shared pipes count once.
- Extra taps add nothing once all ends are reached.

> **Note:** The total can pass the 32-bit limit.

## Coming Up With The Solution

### Example 1: a fork under one long pipe

Take a pipe of 8 from the tank to joint 2, then pipes of 3 and 5 to joints 3 and 4, and a pipe of 6 from the tank to joint 5. The chains are 13, 6 and 3. With 2 taps the answer is 19.

**Why this example?** The second best tap is not the second farthest joint, which shares the long pipe.

### Brute force

Try every set of up to k end joints and measure the union. The number of sets grows far too fast.

### Optimal

Work from the last joint upwards. Each joint offers its parent a chain: its best chain plus its own pipe. The parent keeps the longer one and the shorter chain is finished. These chains cover each pipe once, and the best choice of k taps is exactly the k longest chains.

## Writing The Solution

Read the input, call `longestWet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:open-k-taps-wet-most-pipe-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: adding the k largest distances from the tank, which counts shared pipes twice.

**Split the tree into longest chains, then pick the biggest.**
