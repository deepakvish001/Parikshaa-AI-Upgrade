- **`A && B`** (AND) is true only when **both** A and B are true. Example 1: a child of 13 years and 135 cm is old enough but not tall enough, so `Wait`.
- **`A || B`** (OR) is true when **at least one** of A and B is true. Example 2: day 7 is Sunday, so `Holiday`. It is also true when both are true.
- **`!A`** (NOT) flips true to false and false to true.

**Precedence:** `!` first, then `&&`, then `||`. So `a || b && c` means `a || (b && c)`. Comparisons like `<` and `==` are done before any of them. When you mix `&&` and `||`, **add brackets** even if you know the rule: the reader, and you next week, will thank you.
