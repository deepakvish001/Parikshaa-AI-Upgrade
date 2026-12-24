## Problem

**Count pairs of players at most d apart whose XOR is at least k.**

```text
Input       Output
5 2 4       4
1 5 2 7 4
```

Only pairs one or two places apart are tried. Four of the seven have a score of 4 or more.

## Understand The Problem

- The score is XOR, not the difference.
- Distance is measured in queue positions.
- With n = 100000 the count can reach about 5 billion.

> **Note:** Each new player only needs to know how many of the last d codes are good partners.

## Coming Up With The Solution

### Example 1: codes of 3 bits

Let x = 5 (101) and k = 3 (011). The top bit of k is 0, so partners whose XOR has top bit 1 are all good: codes 0 to 3. Next bit of k is 1, so the XOR bit must be 1: codes starting 11. Last bit of k is 1: the XOR bit must be 1, code 110. That exact code gives XOR 3, which also counts.

**Why this example?** It shows both the whole blocks and the exact match.

### Brute force

Compare each player with the previous d players. When d is near n this is about 5 billion checks.

### Optimal

For each bit level keep a count of window codes for every prefix. For a new code x, walk the bits of k from high to low. If the bit of k is 0, every code that makes the XOR bit 1 here (with all higher bits equal to k) is bigger than k, so add its count. Keep following the prefix that equals k. At the end add codes with XOR exactly k. Then insert x, and remove the code that left the window.

## Writing The Solution

Read the input, call `strongPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:badge-codes-clash-score-nearby-run]]

The time complexity is O(17 n) and the extra space is O(2^17).

Common mistake: forgetting the exact match, which counts only scores above k.

**Compare a XOR with a limit bit by bit, from the top.**
