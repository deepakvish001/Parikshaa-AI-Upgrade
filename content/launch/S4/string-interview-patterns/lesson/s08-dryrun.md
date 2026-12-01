Let us run the centre loop by hand. A bead seller at a mela in Ajmer strings beads in the pattern `abaab`. **How many pieces of the string are palindromes, and which is the longest?**

n = 5, so there are 2n - 1 = 9 centres. For each c, `lo = c / 2` and `hi = lo + c % 2`. Then grow while both ends are inside and `s[lo] == s[hi]`.

| c | start [lo, hi] | kind | grows through | found | count | longest |
|---|---|---|---|---|---|---|
| 0 | [0, 0] | odd | a | a | 1 | a |
| 1 | [0, 1] | even | a ≠ b, stops at once | none | 1 | a |
| 2 | [1, 1] | odd | b, then a = a | b, aba | 3 | aba |
| 3 | [1, 2] | even | b ≠ a | none | 3 | aba |
| 4 | [2, 2] | odd | a, then b ≠ a | a | 4 | aba |
| 5 | [2, 3] | even | a = a, then b = b | aa, baab | 6 | baab |
| 6 | [3, 3] | odd | a, then a ≠ b | a | 7 | baab |
| 7 | [3, 4] | even | a ≠ b | none | 7 | baab |
| 8 | [4, 4] | odd | b, then the right end is out | b | 8 | baab |

Look at centre 5. It is a gap, not a character, and it finds the longest answer, "baab". A program that tries only odd centres would answer "aba" here, which is wrong.

Look at centre 2 too. 1 centre can find more than 1 palindrome: "b" first, then "aba" around it. That is why the count rises by 2 there.

The 5 single beads are always palindromes, so the count is at least n. Here it is 8: 5 singles, plus "aba", "aa" and "baab".

In the player, the bead layer marks the widest palindrome found at each centre, or the centre itself when nothing matched. Before you press play, cover the last 4 columns and fill them in yourself.
