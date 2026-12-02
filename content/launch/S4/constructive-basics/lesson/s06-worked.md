Examples 1 to 3 sit in the sections they teach. Here they are side by side with the 4th, so you can pick 1 and run it again.

| program | section | what it builds | how it checks itself |
|---|---|---|---|
| example 1: the sum equals the product | small n by hand | n − 2 ones, then 2 and n | brute force for n ≤ 5, checker for n ≤ 1000, a wrong answer rejected |
| example 2: a sum and a xor | impossible | x, d, d or -1 | the brute force agrees with the invariants on all 1681 pairs |
| example 3: the standard pieces | standard pieces | 5 pieces for n = 8 | each piece checked for n = 2..500 |
| example 4: no number divides another | this section | n + 1, ..., 2n | a self-test under `#ifdef LOCAL` and `java -ea` |
| the dry-run program | dry run | the zig-zag for n = 7 | count, values, signs |

**Worked example 4: no number divides another.** Print n different integers from 1 to 2n such that none of them divides another. Small n by hand: for n = 1, the number 2 (or 1). For n = 2, the numbers 3 4 (2 3 works too, but 2 4 does not). For n = 3, the numbers 4 5 6. The pattern: take the top half, n + 1 to 2n. The proof: if n + 1 ≤ a < b ≤ 2n, then b ≤ 2n < 2n + 2 ≤ 2a. So b lies strictly between a and 2a, and it cannot be a multiple of a.

The checker follows the order of the last section. The count comes first, then the range 1..2n, then repeats with `seen`, and only then the property. For the property it does not compare every pair, which costs n² steps. It walks the multiples 2v, 3v, ... of each v up to 2n and asks `seen`. That costs about 2n · (1 + 1/2 + 1/3 + ...) steps, which is O(n log n). It returns the reason as text, like "2 divides 4" or "9 is repeated".

With the input 7, both programs print 8 9 10 11 12 13 14. Compile the C++ with `g++ -DLOCAL`, or run the Java with `java -ea Main`, and the line "self-test: all ok for n = 1..300, 4 bad answers rejected" comes first, on the error stream. The judge sees only the answer.

**Guess first.** In example 1, what does the brute force print for n = 4? 1 answer, 1 1 2 4. In example 2, what is printed for x = 0 and s = 6? 0 3 3. In example 3, what would the zig-zag give for n = 5? 1 3 2 5 4.

**Change them.** In example 1, change the guess to n − 1 ones and then n: the sum becomes 2n − 1 and the product n, and the loop prints "999 failed". In example 2, drop `x <= s` from the rule: the brute force now disagrees on pairs like x = 6, s = 4, and the count falls below 1681. In example 4, build 1..n instead: the self-test stops at n = 2, where 1 divides 2.
