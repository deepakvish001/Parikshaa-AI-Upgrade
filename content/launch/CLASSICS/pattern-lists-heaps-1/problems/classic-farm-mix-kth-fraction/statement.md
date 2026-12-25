Harpreet has `n` measuring cans on her farm. Their sizes in millilitres are all different: the smallest can holds `1`, and every other size is a prime number. The sizes are given in increasing order.

To make a mix, she picks two cans. She fills the **smaller** one with neem oil and the **larger** one with water, and pours both into a tank. The **strength** of the mix is the fraction `oil / water`.

**Find the k-th weakest mix among all pairs of cans, and give its two can sizes.** No two pairs have the same strength, so the answer is unique.

Write the function `kthFraction(sizes, k)` (in Python and C: `kth_fraction`) that returns the oil size and the water size.
