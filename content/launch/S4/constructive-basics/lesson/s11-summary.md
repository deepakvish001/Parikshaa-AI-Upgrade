- A **constructive** problem asks you to build any 1 valid object, or print -1. Build the simplest answer; do not search.
- **Small n first.** Solve n = 1 to 5 by hand or with a brute force, write the answers in a table, and look for what is free (1s in a product, a repeated value in a xor).
- **-1 needs a proof.** Look for an invariant: parity (pairs need an even n), sum bounds (n distinct positive values sum to at least n(n + 1)/2), counts (n numbers have n − 1 neighbour pairs). For a sum s and a xor x: x ≤ s and s − x even, then x, d, d.
- **The pieces:** alternating, reverse, 1..n shift, zig-zag (swap positions 2-3, 4-5, ...), pairing i with n + 1 − i, a sorted prefix with a reversed tail, greedy from 1 end. Fix odd n or the last places by hand.
- **The checker** checks every token: count, range, repeats, then the property. It returns a reason. Test it on wrong answers too.
- **The stress loop** calls the builder and the checker for every n up to a few hundred. C++: inside `#ifdef LOCAL`, compile with `-DLOCAL`. Java: `assert selfTest();`, run with `java -ea Main`. Print the self-test's message to `cerr` or `System.err`.
- **The sample is 1 answer, not the answer.** The judge runs a checker. Match exactly only when the statement fixes 1 answer, such as the smallest in dictionary order.
- **Format still counts:** exactly n tokens, -1 as written, values in range, 64-bit sums, fast output.

**Revision card.** Front: how do you solve "print any valid answer, or -1"? Back: small n by hand; an invariant for -1, checked with a brute force; build from pieces; a checker for every token; stress all small n under `#ifdef LOCAL` or `java -ea`; any valid answer is accepted unless the statement fixes 1.
