When should you print -1? Not when you failed to find an answer, but when you can **prove** that none exists. The proof is almost always an **invariant**: something every valid answer must have, which the input cannot give. 3 kinds cover most problems.

**Parity.** Some sums or counts are always even or always odd. Take a permutation p of 1..n with p[p[i]] = i and p[i] ≠ i for every i. It splits the numbers into swapped pairs, so n must be even, and for n = 5 the answer is -1. In the same way, n values that are each +1 or −1 can sum to 0 only when n is even.

**Sum bounds.** If every value has a smallest and a largest size, the total is boxed in. n distinct positive integers sum to at least 1 + 2 + ... + n = n(n + 1)/2, so a smaller target is -1. If the values are also at most m, the sum is at most m + (m − 1) + ... + (m − n + 1). Between the 2 bounds, a step-by-step fix usually reaches every total.

**Counts.** Count what the answer needs and what the input allows. n numbers have only n − 1 neighbour pairs, so "exactly k places where a number is bigger than the next one" needs k ≤ n − 1. A string of length n with no 2 equal neighbours uses 1 letter at most ⌈n/2⌉ times.

**Example: a given sum and a given xor.** Print at most 3 non-negative integers whose sum is s and whose xor is x, or -1. The key identity is a + b = (a xor b) + 2 · (a and b). Adding is xor plus the carries, and each carry is worth 2 of the bit below. So for any numbers:

- the sum is never below the xor: x ≤ s;
- the sum and the xor have the same lowest bit, because both count the odd numbers mod 2: s − x is even.

Those are the invariants. When both hold, put d = (s − x)/2 and print x, d, d. The 2 copies of d cancel in the xor, so the xor is x, and the sum is x + 2d = s.

**Worked example 2** does not just trust this proof. A brute force tries every a, b and c = s − a − b for all 1681 pairs with x, s ≤ 40, and finds 441 possible pairs. The rule "x ≤ s and s − x even" agrees with it on all 1681, and x, d, d passes the checker on all 441. Then it answers 5 queries, with -1 for x = 5, s = 8 (s − x = 3 is odd) and for x = 6, s = 4 (x > s). The last query has s near 10^12, so the values are 64-bit.

> **Note:** A construction that passes its checker proves the answer side. Only a brute force, or a proof, tells you that your -1 is not just a missing idea. Compare your -1 cases with a brute force on every small input.
