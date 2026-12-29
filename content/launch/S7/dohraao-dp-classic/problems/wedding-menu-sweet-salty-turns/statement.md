Find the longest serving list that appears in both orders and alternates between sweet and salty.

- Each order is a string of English letters, one per dish.
- A **capital** letter is a sweet dish, a **small** letter a salty one. Capital and small forms are different dishes.
- You may skip dishes, but never change their order.
- Neighbouring dishes in the list may not both be sweet or both salty. It may start with either.

**Return the length of the longest such list. If no dish is common, the answer is `0`.**

Write the function `longestFeast(a, b)` (in Python and C: `longest_feast`) that returns this length.
