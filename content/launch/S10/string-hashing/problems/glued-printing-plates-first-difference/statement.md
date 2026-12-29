There are `m` plates, numbered 1 to `m`, each with a text.

- A **cast** plate carries a given word.
- A **glued** plate is made from two earlier plates `a` and `b`: its text is the text of `a` followed by the text of `b` (`a` and `b` may be the same plate).

No plate is used up, and texts can become very long.

**For each question `x y`, find the first position where the texts of plates `x` and `y` differ.**

- Positions start at 1.
- If one text is a shorter beginning of the other, the answer is the shorter length plus 1.
- If the two texts are the same, the answer is 0.

Write the function `firstDifferences(plates, asks)` (in Python: `first_differences`; in C: `first_differences(m, word, a, b, q, x, y, out)`) that answers all questions.
