## Problem

**Count the blocks whose removal leaves a shorter word repeated two or more times.**

```text
Input       Output
abacabcab   3
```

Word length 2: `ab` at the start and `ab` at the end, or `aba` and the last `b`, give `abab`. Word length 3: with nothing at the start, the last 6 letters are `cabcab`. Length 4 gives nothing, so 3 cuts.

## Understand The Problem

- The rest is a beginning of length i and an end of length j, and one of them can be empty.
- At least one camel leaves, so i + j ≤ n − 1.
- Pairs are counted, not words.

> **Note:** The answer can be near n²/2, more than 32 bits.

## Coming Up With The Solution

### Example 1: six times a

The rest `aaaaaa` is a·6, aa·3 and aaa·2. With the signs + for m = 2, + for 3 and − for 6 it counts 1 + 1 − 1 = 1.

**Why this example?** It is the smallest rest where plus signs for primes alone fail.

### Brute force

There are n²/2 blocks and each rest must be read. That is 10^14 steps and more.

### Optimal

Fix k and m, size = k·m. The beginning keeps period k for at most a = k + front[k] letters, the end for at most b = k + back[k]. If both parts have k letters or more, the first k and the last k letters of s must be equal, k ≤ i ≤ size − k, i ≤ a and size − i ≤ b. If i < k, the word is the last k letters, and i is at most their common prefix with s. The case j < k is the mirror image. All k and m together are n log n pairs. A rest whose shortest word is said M times appears for every m that divides M. The sum of mu(m) over all divisors is 0 for M > 1, so −mu(m) over m ≥ 2 gives exactly 1.

## Writing The Solution

Read the input, call `countCuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bells-of-the-shortened-caravan-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting that the cut may fall into the first or last word.

**Fix the period, turn the cut into a range, and let signs remove double counts.**
