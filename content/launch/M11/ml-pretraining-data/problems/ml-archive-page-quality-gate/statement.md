An old newspaper archive is being scanned to train a language model. Many scanned pages are junk: a torn corner, a table of symbols, a header printed again and again. Before a page goes in, it passes five checks **in this order**. The first check it fails is its verdict; a page that passes all five is kept.

A **word** is a maximal run of characters that are not spaces; words on a line are parted by single spaces. Let $W$ be the number of words on the page, $C$ the number of characters inside words, $S$ the number of those characters that are not an English letter or a digit, $L$ the number of lines, $E$ the number of lines that end with `...`, and $R$ the number of lines that are exactly equal to some **earlier** line of the same page.

1. `short`: $W < 10$.
2. `word-length`: the mean word length $C / W$ is below 3 or above 10, that is $C < 3W$ or $C > 10W$.
3. `symbols`: more than a fifth of the characters are symbols, $5S > C$.
4. `ellipsis`: more than 30 percent of the lines end with `...`, $10E > 3L$.
5. `repeats`: more than a quarter of the lines repeat an earlier line, $4R > L$.

Every mark is strict: a page exactly on a mark passes that check.

**Write `page_verdict(lines)`.** `lines` is a list of strings, the lines of one page. Return the name of the first failed check, or `keep`.

The program around your function reads the pages and prints the verdicts.
