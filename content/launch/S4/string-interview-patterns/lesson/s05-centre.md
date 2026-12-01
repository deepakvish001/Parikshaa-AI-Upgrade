A palindromic substring is a piece of the string, without gaps, that reads the same both ways. In "abaab" the pieces "aba", "aa" and "baab" are palindromes. **How do you find the longest one, or count them all?**

The brute force tries every start and every end, about n²/2 pieces, and checks each in up to n steps: O(n³). For n = 5000 that is about 2·10^10 steps.

**Expand around the centre.** Every palindrome has a middle. Turn it around: stand at a middle and grow outwards, 1 step on each side, while both sides match. When they stop matching, every palindrome with this middle has been found, and the widest one is the last match.

There are 2 kinds of middles:

- **an odd centre**: 1 character, like the "b" in "aba". Start with lo = hi = i.
- **an even centre**: the gap between 2 characters, like the middle of "abba". Start with lo = i, hi = i + 1.

A string of n characters has n odd centres and n - 1 even centres: 2n - 1 in all. 1 loop covers both: for c from 0 to 2n - 2, set `lo = c / 2` and `hi = lo + c % 2`. Even c gives an odd centre, odd c gives a gap.

Each successful step finds exactly 1 new palindrome, so the same loop **counts** all palindromic substrings: add 1 per match. It also gives the **longest**: keep the widest span seen, and on a tie keep the first one if the question asks for the leftmost.

**Time.** Each centre grows at most n / 2 steps, so the total is O(n²) in the worst case, like "aaaa…a", where every centre grows as far as it can. On random text most centres stop after 1 or 2 steps. Extra space is O(1): only indexes, no copies.

| method | time | extra space |
|---|---|---|
| every piece, checked | O(n³) | O(1) |
| expand around 2n - 1 centres | O(n²) | O(1) |
| Manacher's algorithm (a later chapter) | O(n) | O(n) |

For n up to about 5000 the O(n²) method is the one interviewers expect, because it is short and hard to get wrong. Section 8 runs it on the bead string "abaab", centre by centre.

> **Note:** Do not build substrings inside the loop just to check them. Compare `s[lo]` and `s[hi]` and move the 2 indexes; make 1 substring at the very end for the answer.
