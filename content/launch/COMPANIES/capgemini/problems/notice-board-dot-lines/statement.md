A college printer prints notices in lines of exactly `width` characters. It shows every empty place as a dot `.`. You get the words of a notice in order.

**Filling.** Put words on the current line, in order, while they fit with at least one dot between two neighbouring words. A word that does not fit starts the next line.

**Spacing.** Lines are numbered 1, 2, 3, ... from the top.
- The **last** line has exactly one dot between words, and dots at the end until it is `width` long.
- Any other line with **two or more words** starts with a word and ends with a word. Share the dots among the gaps as equally as possible. If some dots are left over, give one extra dot to each of the **leftmost** gaps on an odd-numbered line, and of the **rightmost** gaps on an even-numbered line.
- Any other line with **one word** has the word in the middle. If the dots cannot be split equally, the right side gets one more.

**Print the finished lines.** Write the function `formatNotice(words, width)` (in Python and C: `format_notice`) that returns the lines in order (in C it prints them).
