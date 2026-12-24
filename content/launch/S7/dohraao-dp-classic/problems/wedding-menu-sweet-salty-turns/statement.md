Two cooks have each written the order in which they would serve dishes at a wedding. Each order is a string of English letters, one letter per dish. A **capital** letter is a sweet dish, a **small** letter is a salty dish. Capital and small forms are different dishes.

The family wants a serving list that appears in **both** orders: you may skip dishes, but never change their order. The list must also **take turns**: two dishes next to each other in it may not both be sweet, and may not both be salty. It may start with either kind.

**Find the length of the longest such list.** If no dish is common, the answer is `0`.

Write the function `longestFeast(a, b)` (in Python and C: `longest_feast`) that returns this length.
