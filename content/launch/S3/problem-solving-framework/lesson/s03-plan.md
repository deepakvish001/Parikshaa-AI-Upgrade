**Step 2** is to plan. Do not hunt for the clever idea first. Build up to it in 4 moves.

1. **Tiny examples by hand.** Take a = 3, 8, 5, 2. The pairs are (3, 8) odd, (3, 5) even, (3, 2) odd, (8, 5) odd, (8, 2) even and (5, 2) odd. The answer is 2.
2. **Edge cases.** n = 1 gives 0 pairs. If all numbers are equal, every pair counts. Is -3 odd? Yes. Note it now: it matters in step 4.
3. **A brute force first.** 2 loops over i < j, checking each sum: O(n²). Too slow for n = 2 · 10^5, but easy to get right, and you will test the fast version with it.
4. **Observations.** In the hand example, the even pairs were (3, 5), odd + odd, and (8, 2), even + even. Odd + even is always odd. So only the parity matters. With E even and O odd numbers, the answer is E(E - 1)/2 + O(O - 1)/2. On the example E = 2 and O = 2, so 1 + 1 = 2. It matches, and it is O(n).

Questions that often lead to an observation:

- What does the answer really depend on?
- What does the brute force compute again and again? Can a variable keep it?
- Would sorting, counting, a running total or a running minimum help?

> **Note:** If no better idea comes and the limits allow it, submit the brute force. A slow answer that fits beats a fast wrong one.
