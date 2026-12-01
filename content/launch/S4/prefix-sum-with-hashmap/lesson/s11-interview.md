This pattern sits behind many favourite questions: "subarray sum equals k", "count subarrays divisible by k", "longest subarray with equal 0s and 1s", "continuous subarray whose sum is a multiple of k" and "count subarrays with XOR k". In contests rated about 1300 to 1700, it hides behind a transform: a balance, a remainder, a parity or a letter mask.

A good answer follows a path:

1. Say the brute force: every stretch with a running total, O(n²).
2. Ask about signs. Values of 0 or more? A window may work. Negative values? Prefix + map.
3. Write the identity: total of l..r = `pre[r] - pre[l-1]`, so look up `pre - k`.
4. Say what the map stores: a count for "how many", the first index for "longest".
5. Say the starting entry, and why: the empty prefix.
6. Give the cost: O(n) average time, O(n) memory, 64-bit prefix and count.
7. Test out loud: k = 0, an answer from index 0, all values 0, negative values, no answer.

> **Note:** A common follow-up is "and the shortest one?" Keep the last index of each prefix instead of the first, and take the smallest `r - j`.
