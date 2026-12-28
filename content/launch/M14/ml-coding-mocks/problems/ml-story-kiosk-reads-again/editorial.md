## Problem

**Count the multiplications of writing `T` words with and without a memory, the memory's bytes, and the largest part.**

```text
Input               Output
1                   128 196 24 tables tables
1 2 1 1 3 5 2 2 2
```

Three words are read with memory and 2 + 3 = 5 without. The extra 68 is two more words in the tables and `wide` parts, 56, and 12 more in `looks`.

## Understand The Problem

- The first turn reads all `p` words in both ways.
- Every turn writes one word, so `guess` is the same in both ways.
- The last written word is never read, so it is never kept.

> **Note:** In real kiosks the start is often long and the answer short. Then the first turn is most of the work, and memory saves less.

## Coming Up With The Solution

### Example 1: two words to begin, three to write

Without memory the turns read 2, 3 and 4 words, 9 in all. They look at 3, 6 and 10 words, 19 in all. With memory 4 words are read, and they look at 1 + 2 + 3 + 4 = 10.

**Why this example?** The two sums, 9 and 19, are all that is needed; the rest is prices.

### Brute force

Play every turn and every word. With 10 million words to write that is about 10^14 steps.

### Optimal

Only two counts matter: words read and words looked at. With memory they are `n = p + T - 1` and `n(n + 1) / 2`. Without, the turns have `p` up to `n` words. Their sum is `T(p + n) / 2`, and the words looked at are the difference of two values of `m(m + 1)(m + 2) / 6`. Multiply by the prices with Python's own whole numbers, which never overflow.

## Writing The Solution

Read the input, call `kiosk_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) and the extra space is O(1).

Common mistake: Letting only the newest word look back when there is no memory. All the older words are worked out again too.

**Count what is read and what is looked at, and the price follows.**
