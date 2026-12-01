A rangoli artist in Jaipur lays out a row of coloured beads, 1 lowercase letter per colour. For every centre of the row she wants to know how wide a mirror pattern can grow around it. **For each of the 2n - 1 centres, print the length of the longest palindrome around that centre.**

The input is 1 line with the string `s` of lowercase letters a to z, with 1 ≤ n ≤ 5000, where n is the length of `s`. Number the centres c = 0, 1, …, 2n - 2. An even c is the bead at index c / 2; an odd c is the gap between the beads at c / 2 and c / 2 + 1. Print 1 line with 2n - 1 numbers, separated by single spaces. For a gap whose 2 beads differ, the length is 0.

For `abaab`, print `1 0 3 0 1 4 1 0 1`: centre 2 grows to "aba" and centre 5 grows to "baab". For `aaaa`, print `1 2 3 4 3 2 1`. For 1 bead, print `1`.

Use the loop from the lesson: `lo = c / 2`, `hi = lo + c % 2`, then move `lo--` and `hi++` while both are inside and `s[lo] == s[hi]`. When it stops, the palindrome was `s[lo + 1 .. hi - 1]`, so its length is `hi - lo - 1`. For n = 5000 beads of 1 colour the loop takes about 12.5 million steps, which is fast. Build the line in a `string` and print it once. The starter reads the input; replace the line that prints 0.
