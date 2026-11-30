Let's watch a doubling loop step by step, with n = 40. Each frame shows `i` and `steps` after the loop body runs, and the lines printed so far.

The loop starts at i = 1 and doubles: 1, 2, 4, 8, 16, 32. The next value would be 64, which is more than 40, so the loop stops after **6** steps. Check it with the formula: ⌊log₂ 40⌋ = 5 (because 2^5 = 32 ≤ 40 < 64 = 2^6), and 5 + 1 = 6.

Notice how slowly `steps` grows while `i` races ahead. If n were 40000, the loop would run only 16 times.
