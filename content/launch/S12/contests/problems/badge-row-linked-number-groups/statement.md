`n` scouts stand in a row. Scout `i` wears a badge with the number `badge[i]`. Several scouts may wear the same number.

The camp leader picks all the scouts from position `l` to position `r` and writes down the different badge numbers among them. Numbers that follow each other without a gap, like `4, 5, 6`, form one **link**. A link is as long as it can be: here neither `3` nor `7` is on the list. The **score** of the stretch is the sum, over all links, of the square of the number of values in the link.

For example, the list `2, 4, 5, 6, 9` has links of sizes 1, 3 and 1, so its score is `1 + 9 + 1 = 11`.

**Answer `q` such questions: print the score of each stretch.**

Write the function `linkScores(badge, queries)` (in Python and C: `link_scores`) that returns the scores in the order of the questions.
