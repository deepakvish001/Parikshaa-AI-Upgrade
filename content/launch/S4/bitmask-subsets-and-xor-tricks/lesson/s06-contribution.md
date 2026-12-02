Many problems ask for a total over all pairs or all stretches: the sum of `a[i] ^ a[j]` over all pairs, the sum of the ORs of all stretches, and so on. There are about n^2 / 2 of them, far too many for n = 10^5. The trick is to **look at 1 bit at a time**.

Every result splits into its bits: x = the sum over b of (bit b of x) · 2^b. So a sum of results is the sum over b of 2^b times the number of results that have bit b set. And bit b of `a ^ c`, `a & c` or `a | c` depends only on bit b of a and of c. For 1 bit, every value is just a 0 or a 1. So you need to count how many pairs or stretches give a 1 at bit b. That count is usually a short formula.

**Over all pairs.** At bit b, let `ones` be the number of values with bit b set, and `zeros = n - ones`.

| result | pairs with bit b = 1 | why |
|---|---|---|
| `a[i] & a[j]` | ones · (ones − 1) / 2 | both must have the bit |
| `a[i] \| a[j]` | n(n − 1)/2 − zeros · (zeros − 1)/2 | all pairs, minus those where neither has it |
| `a[i] ^ a[j]` | ones · zeros | exactly 1 of the 2 has it |

Then add `count << b` to the answer for each b. That is O(30 · n) time for values below 2^30. The OR line uses a common move: counting the opposite is easier. "At least 1 has the bit" is all pairs minus "none has it".

The same idea counts pairs with an odd XOR (bit 0 only), or adds up the number of differing bits over all pairs (ones · zeros, without the 2^b).

**Over all stretches.** Fix bit b and look at it as a row of 0s and 1s. For the OR of stretches, a stretch has bit b in its OR unless all of its values have a 0 there. A run of z zeros holds z(z + 1)/2 such stretches. So the count is n(n + 1)/2 minus the sum of z(z + 1)/2 over the runs of zeros. For the AND of stretches, count the stretches that lie inside runs of 1s. For the XOR of stretches, use the prefix XOR of that 1 bit: a stretch has bit b set when its 2 prefix bits differ, so the count is (prefixes with bit 0) · (prefixes with bit 1).

**When only odd or even matters.** For an XOR of many values, a value that appears an even number of times cancels out. So for "the XOR of the XORs of all stretches", you only need to know whether each a[i] is in an odd number of stretches. a[i] is in i · (n − i + 1) stretches, with positions from 1. The answer is the XOR of the a[i] whose count is odd.

**Overflow.** The counts get big. For n = 10^5, ones · zeros can be 2.5 · 10^9, which is more than an `int` holds. Make the counts `long long` or `long`. Then check that the total fits. The largest sum of ANDs over all pairs, with n = 10^5 and every value 2^30 − 1, is about 5.4 · 10^18. That is below 2^63 − 1 ≈ 9.2 · 10^18, so a signed 64-bit total is safe.

Worked example 4 takes 6 values, `12 5 9 14 7 3`, and prints a table for bits 0 to 3: ones, zeros, and the number of pairs whose AND and whose OR has the bit. Bit 0, for example, has 4 ones and 2 zeros, so 4 · 3 / 2 = 6 pairs have it in the AND and 15 − 1 = 14 in the OR. The totals are 60 for AND and 190 for OR, and a loop over all 15 pairs agrees. The last line prints the worst case above for n = 10^5.
